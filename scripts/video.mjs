// 描き足す図（say・film）を、声の付いた解説動画（mp4）にする。決まりは VIDEO.md。
//   node scripts/video.mjs <出力.mp4> <場面1.html> [<場面2.html> …] [--voice=auto|voicevox|say|none]
//     [--speaker=<声の番号>] [--speed=<声の速さ>] [--voice-url=<エンジンの場所>] [--fps=30] [--size=1920x1080]
//   node scripts/video.mjs --speakers            声の一覧（VOICEVOX の番号と名前）
//   node scripts/video.mjs --check <場面.html> …  読む文と時間割だけを見る（動画は作らない。--voice を渡すと、その声の長さと読みで見る）
//
// 流れ：場面から読む文を取り出す → 文ごとに声を作る → 声の長さで時間割を決める → コマを書き出す → 音と合わせる。
// 声の長さが、絵の時間を決める。場面は渡した順に、切り替えてつなぐ。
// 一緒に書き出すもの：<出力>.srt（字幕。動画には焼き込まない）、<出力>.json（文・読み・時間割の記録）。
//
// 声（--voice）
//   voicevox  VOICEVOX のエンジン（http://127.0.0.1:50021。アプリを起動しておく）。互換のエンジンは --voice-url で渡す
//   say       macOS の読み上げ（Kyoko）。仮の声
//   none      声なし。字数から見積もった時間割で、絵だけの動画にする
//   auto      VOICEVOX が動いていれば voicevox、無ければ say、それも無ければ none（既定。どれを使ったかを結果に出す）
// ffmpeg が要る。PATH に無ければ、`npm install --no-save ffmpeg-static` で入れた物を使う。
import { launch, open } from './browser.mjs';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find(a => a.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const flag = k => args.includes(`--${k}`);
const files = args.filter(a => !a.startsWith('--'));
const voiceUrl = opt('voice-url', 'http://127.0.0.1:50021').replace(/\/$/, '');
const speaker = +opt('speaker', 20), speed = +opt('speed', 1), fps = +opt('fps', 30);
const [W, H] = opt('size', '1920x1080').split('x').map(Number);
const RATE = 24000;   // 声の標本化周波数（VOICEVOX の既定に合わせる）
const die = (m, c = 2) => { console.error(m); process.exit(c); };

// ── 声 ──
const vv = async (p, init) => {
  const r = await fetch(voiceUrl + p, init);
  if (!r.ok) throw new Error(`${p.split('?')[0]} が ${r.status} を返した`);
  return r;
};
const vvAlive = async () => { try { await vv('/version', { signal: AbortSignal.timeout(1500) }); return true; } catch { return false; } };
const vvSpeakers = async () => (await (await vv('/speakers')).json()).flatMap(s => s.styles.map(st => ({ id: st.id, name: s.name, style: st.name, uuid: s.speaker_uuid })));
// wav を読む（16bit・1ch の PCM だけ）。→ Int16Array
const readWav = buf => {
  let p = 12, fmt = null, data = null;
  while (p + 8 <= buf.length) {
    const id = buf.toString('ascii', p, p + 4), size = buf.readUInt32LE(p + 4);
    if (id === 'fmt ') fmt = { ch: buf.readUInt16LE(p + 10), rate: buf.readUInt32LE(p + 12), bits: buf.readUInt16LE(p + 22) };
    if (id === 'data') { data = buf.subarray(p + 8, Math.min(buf.length, p + 8 + size)); break; }
    p += 8 + size + (size & 1);
  }
  if (!fmt || !data || fmt.ch !== 1 || fmt.bits !== 16 || fmt.rate !== RATE) throw new Error(`声の形式が合わない（${JSON.stringify(fmt)}。${RATE}Hz・16bit・1ch にする）`);
  return new Int16Array(data.buffer, data.byteOffset, data.length >> 1).slice();
};
const voices = {
  // VOICEVOX：読み（かな）と声を返す。読みは、読み間違いを聞かずに見つけるために記録する
  async voicevox(text) {
    const q = await (await vv(`/audio_query?speaker=${speaker}&text=${encodeURIComponent(text)}`, { method: 'POST' })).json();
    q.speedScale = speed; q.outputSamplingRate = RATE; q.outputStereo = false;
    const wav = Buffer.from(await (await vv(`/synthesis?speaker=${speaker}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(q) })).arrayBuffer());
    return { pcm: readWav(wav), kana: q.kana };
  },
  // macOS の読み上げ。読みは返らない
  async say(text, dir, i) {
    const f = path.join(dir, `say-${i}.wav`);
    const r = spawnSync('say', ['-v', opt('say-voice', 'Kyoko'), ...(speed === 1 ? [] : ['-r', String(Math.round(180 * speed))]), '--file-format=WAVE', `--data-format=LEI16@${RATE}`, '-o', f, text]);
    if (r.status !== 0) throw new Error('say が失敗した：' + r.stderr);
    return { pcm: readWav(fs.readFileSync(f)) };
  },
};

if (flag('speakers')) {
  if (!(await vvAlive())) die(`VOICEVOX のエンジンに届かない（${voiceUrl}）。アプリを起動する`);
  for (const s of await vvSpeakers()) console.log(`${String(s.id).padStart(4)}  ${s.name}（${s.style}）`);
  process.exit(0);
}

const checkOnly = flag('check');
const out = checkOnly ? null : files.shift();
if (!files.length || (!checkOnly && !/\.mp4$/.test(out))) die('usage: node scripts/video.mjs <出力.mp4> <場面.html> […] [--voice=auto|voicevox|say|none] [--speaker=20]');

let voice = opt('voice', checkOnly ? 'none' : 'auto');
if (!['auto', 'voicevox', 'say', 'none'].includes(voice)) die('--voice は auto / voicevox / say / none');
if (voice === 'auto' || voice === 'voicevox') {
  const alive = await vvAlive();
  if (voice === 'voicevox' && !alive) die(`VOICEVOX のエンジンに届かない（${voiceUrl}）。アプリを起動するか、--voice=say にする`);
  voice = alive ? 'voicevox' : spawnSync('which', ['say']).status === 0 ? 'say' : 'none';
}

// ── ffmpeg ──
const ffmpeg = (() => {
  if (checkOnly) return null;
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  if (spawnSync('ffmpeg', ['-version']).status === 0) return 'ffmpeg';
  try { return createRequire(import.meta.url)('ffmpeg-static'); } catch { return null; }
})();
if (!checkOnly && !ffmpeg) die('ffmpeg が見つからない。`npm install --no-save ffmpeg-static` か `brew install ffmpeg` で入れる（場所は FFMPEG_PATH でも渡せる）');

// ── 場面ごとに、読む文 → 声 → 時間割 ──
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zukai-video-'));
const browser = await launch();
const scenes = [];
// クレジットの書き方は、声ごとに違う（「VOICEVOX:もち子(cv 明日葉よもぎ)」など）。声の持ち主の利用規約の文から取り、文も記録に残す
let credit = null, policy = null;
if (voice === 'voicevox') {
  const s = (await vvSpeakers()).find(s => s.id === speaker);
  if (!s) die(`声の番号 ${speaker} が無い。--speakers で一覧を見る`);
  policy = (await (await vv(`/speaker_info?resource_format=url&speaker_uuid=${s.uuid}`)).json()).policy || null;
  credit = policy?.match(/VOICEVOX[:：][^」\n]+/)?.[0] || `VOICEVOX:${s.name}`;
}
for (const [n, src] of files.entries()) {
  const { page, errors, hand } = await open(browser, src, { width: W, height: H, scale: 1 });
  // 図を画面いっぱいに、縦横の比を保って置く。余った所は白
  await page.addStyleTag({ content: 'html,body{margin:0;height:100%;background:#ffffff;overflow:hidden}svg{display:block;width:100vw;height:100vh}' });
  const lines = await page.evaluate(() => (window.Zukai?.lines ? window.Zukai.lines() : []));
  if (!lines.length) die(`${src}：読む文が無い。z.say(文) で区切り、最後に z.film() を呼ぶ`);
  if (errors.length || !hand) die(`${src}：${errors.join(' / ') || 'Yusei Magic が読み込めない'}`, 1);
  const clips = [];
  for (const [i, l] of lines.entries()) clips.push(voice === 'none' ? {} : await voices[voice](l.read, tmp, `${n}-${i}`));
  const plan = await page.evaluate(lens => window.Zukai.time(lens), voice === 'none' ? null : clips.map(c => c.pcm.length / RATE));
  // 描き終えた絵での検査は、render.mjs がする。ここでは、止めるだけ
  await page.evaluate(() => window.Zukai.seek(0));
  scenes.push({ src, page, lines, clips, plan });
}

// ── 記録と字幕 ──
const r2 = v => Math.round(v * 100) / 100;
let offset = 0;
const report = { voice, speaker: voice === 'voicevox' ? speaker : null, credit, policy, fps, size: [W, H], scenes: [] };
const cues = [];
for (const s of scenes) {
  s.offset = offset;
  report.scenes.push({
    src: s.src, start: r2(offset), length: r2(s.plan.total),
    lines: s.lines.map((l, i) => {
      const at = offset + s.plan.starts[i], len = s.clips[i].pcm ? s.clips[i].pcm.length / RATE : (s.plan.starts[i + 1] ?? s.plan.total) - s.plan.starts[i];
      cues.push([at, at + len, l.text]);
      return Object.assign({ at: r2(at), length: r2(len), text: l.text }, l.read !== l.text && { read: l.read }, s.clips[i].kana && { kana: s.clips[i].kana }, { draw: r2(s.plan.draws[i][1] - s.plan.draws[i][0]) });
    }),
  });
  offset += s.plan.total;
}
report.length = r2(offset);
if (checkOnly) { console.log(JSON.stringify(report, null, 1)); await browser.close(); process.exit(0); }

const stamp = t => { const ms = Math.round(t * 1000), p = (v, n = 2) => String(v).padStart(n, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const base = out.replace(/\.mp4$/, '');
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(base + '.srt', cues.map(([a, b, t], i) => `${i + 1}\n${stamp(a)} --> ${stamp(b)}\n${t}\n`).join('\n'));
fs.writeFileSync(base + '.json', JSON.stringify(report, null, 1) + '\n');

// ── 音：文ごとの声を、時間割の位置に置く ──
const frames = Math.ceil(offset * fps), total = frames / fps;
const pcm = new Int16Array(Math.ceil(total * RATE));
for (const s of scenes) s.clips.forEach((c, i) => {
  const at = Math.round((s.offset + s.plan.starts[i]) * RATE);
  if (c.pcm) pcm.set(c.pcm.subarray(0, Math.max(0, pcm.length - at)), at);
});
const wav = path.join(tmp, 'voice.wav'), head = Buffer.alloc(44), bytes = pcm.length * 2;
head.write('RIFF', 0); head.writeUInt32LE(36 + bytes, 4); head.write('WAVEfmt ', 8); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22);
head.writeUInt32LE(RATE, 24); head.writeUInt32LE(RATE * 2, 28); head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34); head.write('data', 36); head.writeUInt32LE(bytes, 40);
fs.writeFileSync(wav, Buffer.concat([head, Buffer.from(pcm.buffer, pcm.byteOffset, bytes)]));

// ── コマ：時刻ごとの絵を ffmpeg に流す。絵が動かない間は、前のコマを使い回す ──
const ff = spawn(ffmpeg, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-i', wav,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-r', String(fps),
  '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'pipe'] });
let ffErr = ''; ff.stderr.on('data', d => { ffErr += d; });
const done = new Promise(res => ff.on('close', res));
const write = buf => new Promise((res, rej) => ff.stdin.write(buf, e => (e ? rej(e) : res())));
let shots = 0;
for (const s of scenes) {
  await s.page.bringToFront();
  const n0 = Math.round(s.offset * fps), n1 = Math.round((s.offset + s.plan.total) * fps);
  let buf = null, prev = -1;
  for (let f = n0; f < n1; f++) {
    const t = f / fps - s.offset;
    // 前のコマとの間に、描いている時間が重なるときだけ撮り直す
    if (!buf || s.plan.draws.some(([a, b]) => a <= t && b >= prev)) {
      await s.page.evaluate(t => window.Zukai.seek(t), t);
      buf = await s.page.screenshot({ type: 'png', optimizeForSpeed: true }); shots++;
    }
    prev = t;
    await write(buf);
  }
}
ff.stdin.end();
const code = await done;
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
if (code !== 0) die('ffmpeg が失敗した：' + ffErr, 1);
console.log(JSON.stringify({ out, srt: base + '.srt', record: base + '.json', seconds: r2(total), frames, shots, voice, credit }));
if (voice === 'say') console.error('声は macOS の読み上げ（仮の声）。VOICEVOX を起動してから作り直すと、VOICEVOX の声になる');
if (credit) console.error(`クレジット表記が要る：${credit}\n声の利用規約（記録の policy にも入っている）：\n${policy || '読めなかった。声の持ち主の規約を確かめる'}`);
