// 情景図ベンチ。「伝えたい1文」が、文字を消した絵だけで読み手に伝わるかを測る（手順は bench/README.md）。
//   node scripts/bench.mjs new [--set=scenes] [--readers=1] [--note=<メモ>]   回を作る。描く指示を用意する。リモートより古いと止まる
//   node scripts/bench.mjs render [<回>]    図を書き出し、文字抜きの絵を読み手の置き場に配る
//   node scripts/bench.mjs collect [<回>]   読み手の答えを集め、判定の入力を作る
//   node scripts/bench.mjs score [<回>]     判定を集計し、summary.md と bench/history.jsonl に記録する
//   node scripts/bench.mjs history          これまでの点を並べる
// <回> を省くと、いちばん新しい回を使う。
// このスクリプトは Claude を呼ばない。「描く・読む・判定する」は、出てきた指示ファイルを、エージェントに1つずつ渡して行う。
// 読み手と判定の置き場は、リポジトリの外（OS の一時フォルダ）に作る。フォルダの名前は乱数で、狙いの1文を読み手に漏らさない。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const B = path.join(root, 'bench'), RUNS = path.join(B, 'runs'), HISTORY = path.join(B, 'history.jsonl');
const args = process.argv.slice(2), cmd = args[0];
const pos = args.slice(1).filter(a => !a.startsWith('--'));
const opt = name => { const a = args.find(a => a.startsWith(`--${name}=`)); return a ? a.slice(name.length + 3) : null; };
const die = m => { console.error(m); process.exit(2); };
const rel = p => path.relative(root, p);
const readJSON = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ''));
const writeJSON = (p, v) => fs.writeFileSync(p, JSON.stringify(v, null, 2) + '\n');
const fill = (name, vars) => fs.readFileSync(path.join(B, 'prompts', name), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k]);
const git = (...a) => (spawnSync('git', a, { cwd: root, encoding: 'utf8' }).stdout || '').trim();
const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
const pct = v => `${Math.round(v * 100)}%`;
const load = () => {
  const stamp = pos[0] || (fs.existsSync(RUNS) ? fs.readdirSync(RUNS).filter(d => fs.existsSync(path.join(RUNS, d, 'run.json'))).sort().pop() : null);
  if (!stamp || !fs.existsSync(path.join(RUNS, stamp, 'run.json'))) die(`回が無い${pos[0] ? `: ${pos[0]}` : ''}。先に node scripts/bench.mjs new`);
  return readJSON(path.join(RUNS, stamp, 'run.json'));
};
const save = run => writeJSON(path.join(RUNS, run.stamp, 'run.json'), run);
const tasks = (title, files) => { console.log(`\n${title}（エージェントを1つずつ立て、「次のファイルの指示に従う」とだけ伝える）`); files.forEach(f => console.log(`  ${f}`)); };

if (cmd === 'new') {
  const set = opt('set') || 'scenes', readers = Math.max(1, +(opt('readers') || 1));
  const file = path.join(B, 'sets', `${set}.json`);
  if (!fs.existsSync(file)) die(`1文の一覧が無い: ${rel(file)}`);
  // 古い部品で測らない。リモートの方が進んでいたら、取り込むまで回を作らない
  spawnSync('git', ['fetch', '-q'], { cwd: root, timeout: 30000 });
  const behind = +git('rev-list', '--count', 'HEAD..@{u}') || 0;
  if (behind && !args.includes('--stale')) die(`この作業ツリーは、リモートより ${behind} コミット古い。git pull してから回す（古いまま測るなら --stale）`);
  const d = new Date(), p2 = n => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
  const dir = path.join(RUNS, stamp), draw = [];
  const figs = readJSON(file).map(it => {
    const fdir = path.join(dir, it.id);
    fs.mkdirSync(fdir, { recursive: true });
    if (it.html) return { id: it.id, sentence: it.sentence, must: it.must, html: it.html, draw: false };
    fs.writeFileSync(path.join(fdir, 'draw.md'), fill('draw.md', { sentence: it.sentence, dir: rel(fdir) }));
    draw.push(rel(path.join(fdir, 'draw.md')));
    return { id: it.id, sentence: it.sentence, must: it.must, html: rel(path.join(fdir, 'fig.html')), draw: true };
  });
  save({ stamp, set, readers, note: opt('note') || '', commit: git('rev-parse', '--short', 'HEAD'), dirty: !!git('status', '--porcelain'),
    tmp: path.join(os.tmpdir(), 'zukai-bench', stamp), figs });
  console.log(`回 ${stamp}（${set}、図 ${figs.length} 枚、読み手 ${readers} 人ずつ）を作った: ${rel(dir)}`);
  if (draw.length) tasks('描く', draw);
  console.log(`\n${draw.length ? '描き終えたら' : '次は'}: node scripts/bench.mjs render ${stamp}`);
} else if (cmd === 'render') {
  const run = load(), dir = path.join(RUNS, run.stamp), read = [];
  for (const fig of run.figs) {
    const src = path.join(root, fig.html), fdir = path.join(dir, fig.id);
    delete fig.readers; delete fig.check;
    if (!fs.existsSync(src)) { fig.status = 'no-figure'; console.log(`${fig.id}: 図が無い（${fig.html}）`); continue; }
    const shot = (out, extra) => spawnSync(process.execPath, [path.join(root, 'scripts/render.mjs'), src, out, ...extra], { cwd: root, encoding: 'utf8' });
    const notext = path.join(fdir, 'fig-notext.png');
    fs.rmSync(notext, { force: true });
    const a = shot(path.join(fdir, 'fig.png'), []);
    shot(notext, ['--no-text']);
    let res = null;
    try { res = JSON.parse((a.stdout || '').trim().split('\n').pop()); } catch { /* 書き出しが JSON を返す前に止まった */ }
    const c = res?.check, n = k => c?.[k]?.length || 0;
    fig.check = { ok: a.status === 0, fail: n('overlap') + n('clip') + n('small'), warn: n('through') + n('cross') + n('align') + n('blank') + n('sentence'), errors: res?.errors?.length || 0 };
    if (!fs.existsSync(notext)) { fig.status = 'render-failed'; console.log(`${fig.id}: 書き出せない\n${(a.stderr || '').trim()}`); continue; }
    fig.status = 'rendered';
    fig.readers = Array.from({ length: run.readers }, () => {
      const key = crypto.randomBytes(4).toString('hex'), rdir = path.join(run.tmp, key);
      fs.mkdirSync(rdir, { recursive: true });
      fs.copyFileSync(notext, path.join(rdir, 'fig.png'));
      fs.writeFileSync(path.join(rdir, 'task.md'), fill('read.md', { dir: rdir }));
      read.push(path.join(rdir, 'task.md'));
      return { key, dir: rdir };
    });
    console.log(`${fig.id}: 書き出した（検査の失敗 ${fig.check.fail}、警告 ${fig.check.warn}${fig.check.errors ? `、ページのエラー ${fig.check.errors}` : ''}）`);
  }
  save(run);
  if (read.length) tasks('読む', read);
  console.log(`\n読み終えたら: node scripts/bench.mjs collect ${run.stamp}`);
} else if (cmd === 'collect') {
  const run = load(), input = [], missing = [];
  for (const fig of run.figs) for (const r of fig.readers || []) {
    delete r.answer;
    try {
      const a = readJSON(path.join(r.dir, 'answer.json'));
      if (typeof a.sentence !== 'string' || !a.sentence.trim()) throw new Error('sentence が無い');
      r.answer = { first: a.first || '', sentence: a.sentence.trim(), confidence: a.confidence || '', unknown: Array.isArray(a.unknown) ? a.unknown : [], people: Array.isArray(a.people) ? a.people : [] };
      input.push({ key: r.key, target: fig.sentence, must: fig.must, reader: r.answer.sentence });
    } catch (e) { missing.push(`${fig.id}: ${path.join(r.dir, 'answer.json')}（${e.message.split('\n')[0]}）`); }
  }
  save(run);
  if (missing.length) { console.log('答えが読めない（点は 0 で数える。読み直すなら、同じ指示ファイルをもう一度渡す）'); missing.forEach(m => console.log(`  ${m}`)); }
  if (!input.length) die('答えが1つも無い');
  const jdir = path.join(run.tmp, 'judge');
  fs.mkdirSync(jdir, { recursive: true });
  fs.rmSync(path.join(jdir, 'output.json'), { force: true });
  writeJSON(path.join(jdir, 'input.json'), input);
  fs.writeFileSync(path.join(jdir, 'task.md'), fill('judge.md', { dir: jdir }));
  console.log(`答え ${input.length} 件を集めた`);
  tasks('判定する', [path.join(jdir, 'task.md')]);
  console.log(`\n判定を終えたら: node scripts/bench.mjs score ${run.stamp}`);
} else if (cmd === 'score') {
  const run = load(), dir = path.join(RUNS, run.stamp), out = path.join(run.tmp, 'judge', 'output.json');
  if (!fs.existsSync(out)) die(`判定が無い: ${out}`);
  const judged = new Map(readJSON(out).map(j => [j.key, j]));
  for (const fig of run.figs) {
    for (const r of fig.readers || []) {
      const j = r.answer && judged.get(r.key);
      const ok = j && Array.isArray(j.met) && j.met.length === fig.must.length;
      r.met = ok ? j.met.map(Boolean) : fig.must.map(() => false);
      r.reason = ok ? j.reason || '' : !r.answer ? '答えが無い' : j ? '判定の形が合わない' : '判定が無い';
      r.score = mean(r.met.map(Number));
    }
    fig.score = mean((fig.readers || []).map(r => r.score));
  }
  const rs = run.figs.flatMap(f => f.readers || []).filter(r => r.answer), people = rs.flatMap(r => r.answer.people);
  run.result = {
    figs: run.figs.length,
    score: +mean(run.figs.map(f => f.score)).toFixed(3),                    // 要点が伝わった割合（図の平均）
    full: run.figs.filter(f => f.score === 1).length,                        // 要点がすべて伝わった図の数
    unknown: +mean(rs.map(r => r.answer.unknown.length)).toFixed(2),         // 読み手が迷った物の数（答え1件あたり）
    people: people.length, readable: people.filter(p => p.readable).length,  // 人物の数と、行為が読めた数
    checkFail: run.figs.filter(f => f.check && f.check.fail).length,         // 機械の検査で失敗した図の数
    noFigure: run.figs.filter(f => f.status !== 'rendered').length,          // 図が無い・書き出せない図の数
  };
  save(run);
  const R = run.result, esc = s => String(s).replace(/\|/g, '｜').replace(/\n/g, ' ');
  const md = [`# 情景図ベンチ ${run.stamp}`, '',
    `- 1文の一覧：\`${run.set}\`。読み手は図ごとに ${run.readers} 人。コミット \`${run.commit}\`${run.dirty ? '（未コミットの変更あり）' : ''}${run.note ? `。${run.note}` : ''}`,
    `- 要点が伝わった割合：**${pct(R.score)}**（すべて伝わった図 ${R.full} / ${R.figs}）`,
    `- 読み手が迷った物：答え1件あたり ${R.unknown} 個`,
    `- 人物の行為が読めた：${R.readable} / ${R.people} 人`,
    `- 機械の検査で失敗した図：${R.checkFail}。図が無い・書き出せない：${R.noFigure}`, ''];
  for (const fig of run.figs) {
    md.push(`## ${fig.id}（${pct(fig.score)}）`, '', `狙い：${fig.sentence}`, '');
    if (fig.status !== 'rendered') { md.push(fig.status === 'no-figure' ? '図が無い。' : '書き出せない。', ''); continue; }
    md.push(`![${fig.id}](${fig.id}/fig.png)`, '', '| 読み手の1文 | 自信 | ' + fig.must.map(esc).join(' | ') + ' |', '|---|---|' + fig.must.map(() => '---|').join(''));
    for (const r of fig.readers) md.push(`| ${r.answer ? esc(r.answer.sentence) : '答えが無い'} | ${r.answer ? esc(r.answer.confidence) : ''} | ${r.met.map(m => m ? '○' : '×').join(' | ')} |`);
    md.push('');
    for (const r of fig.readers) {
      if (r.reason) md.push(`- 判定：${esc(r.reason)}`);
      for (const p of r.answer?.people || []) md.push(`- 人物（${esc(p.where)}）：${esc(p.readable ? `読めた。${p.action}` : `読めない。${p.why}`)}`);
      for (const u of r.answer?.unknown || []) md.push(`- 迷った物（${esc(u.where)}）：${esc(u.looks_like)}`);
    }
    md.push('');
  }
  fs.writeFileSync(path.join(dir, 'summary.md'), md.join('\n'));
  const line = { stamp: run.stamp, set: run.set, readers: run.readers, commit: run.commit, dirty: run.dirty, note: run.note, ...R };
  const old = fs.existsSync(HISTORY) ? fs.readFileSync(HISTORY, 'utf8').split('\n').filter(Boolean).filter(l => JSON.parse(l).stamp !== run.stamp) : [];
  fs.writeFileSync(HISTORY, [...old, JSON.stringify(line)].join('\n') + '\n');
  console.log(md.slice(2, 7).join('\n'));
  run.figs.forEach(f => console.log(`  ${pct(f.score).padStart(4)}  ${f.id}`));
  console.log(`\n結果: ${rel(path.join(dir, 'summary.md'))}\n記録: ${rel(HISTORY)}`);
} else if (cmd === 'history') {
  if (!fs.existsSync(HISTORY)) die('記録が無い');
  for (const l of fs.readFileSync(HISTORY, 'utf8').split('\n').filter(Boolean)) {
    const h = JSON.parse(l);
    console.log(`${h.stamp}  ${h.set.padEnd(9)} ${pct(h.score).padStart(4)}  すべて伝わった ${h.full}/${h.figs}  迷った物 ${h.unknown}  人物 ${h.readable}/${h.people}  ${h.commit}${h.dirty ? '+' : ''}  ${h.note || ''}`);
  }
} else {
  die('usage: node scripts/bench.mjs new|render|collect|score|history（手順は bench/README.md）');
}
