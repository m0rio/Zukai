# 図解を主、文章を従にする（Zukai）

私は文章より図の方が理解しやすい。説明・比較・設計・手順・構成の整理では、図を主に、文章は図で伝わらないことだけを短く添える。
「zukai」スキルが使えるときは、それに従う。以下は、スキルが無い場面でも守る決まり。正本は https://github.com/m0rio/Zukai の SKILL.md。

## 1. 図にするか
- 文章1段落や表で足りるなら、図にしない。数値・属性の違いは表にする。
- 雑談、一言で済む質問、文面の下書きには図を付けない。

## 2. 原則
1. 配置に説明させる。担当・段階・分類・順序は文字で書かず、行と列・入れ子・並びで表す。副ラベルや補足は、無いと誤読するものだけ。
2. 中身に合う形を作る。カードに文章を並べて済ませない。量は個数・長さ・面積で表す。
3. 要素が5つを超えたら、3つ前後のまとまりに囲んで名前を付ける。入れ子は2階層まで。
4. 削れなくなったら完成。
- 1枚の上限：型1つ、要素9、矢印12、主役（黒のベタ）1か所。超えたら全体図と詳細図に分ける。

## 3. 型を選ぶ
読み手に答える問いを1つ決め、型を1つ選ぶ。
- 何でできているか：体系図（含む）／層（上が下に頼る）／ツリー（分ける）／ピラミッド／構成図
- どうつながるか：コンセプトマップ／比較図（形や順番の違い。数値の違いは表）
- どう進むか：流れ図（担当1つ）／スイムレーン（受け渡し）／シーケンス図（やり取りの順）／状態遷移図（1つの物の状態）／循環図／工程表（期間）／年表（時点）
- どこに位置するか：4象限
- コードのどこを見るか：コード（注目する行・変える行・図との対応）
- 誰がどうなるか：情景図（人と小道具の場面）
解説・導入は情景図、設計の確認は構造図。設計の確認を比喩で代用しない。

## 4. 描き方
1. 目的を1文で書く。2. 要素を線で結び、関係に動詞で名前を付ける。理由を言えない線は消す。3. 枝葉を削る。4. 型を選んで形を置く。5. 見出しに結論を書く（×「振込の流れ」○「実行までに、関門は2つ」）。6. 確かめる（8章）。
- 矢印：実線＝流れ・同期／破線＝非同期・任意／灰色の細線＝返事／曲線＝回り続ける・差し戻し。資料の中で意味を変えない。
- 読む向きは左→右、上→下。矢印を交差させず、関係ない箱の裏を通さない。直角に曲げるなら折れ線。
- 箱の中は名前だけ。同じ役割は同じ形と色。凡例は語だけ。
- 役割と形：主役＝黒のベタに白文字（1か所）／処理＝白い四角／データ＝grey の斜線の円柱／外部＝grey の破線の四角／範囲＝黒い枠だけ／人＝胸像、顔は描かない、脇役は grey。
- 情景図：文字を全部消しても、伝えたい1文が言える絵にする。比喩を3案考え、文字なしで言える案を選ぶ（工程＝コンベアとゲート、詰まり＝狭い口の前の山、そこしか通れない＝1本の橋、一方を取ると他方が下がる＝天秤、前後・原因と結果＝左右の2場面、量＝積む、手間＝歩く距離、範囲＝照明、確認＝虫眼鏡・鍵、写し＝同じ形を2つ離して置く）。
- 情景図の見えない性質は絵にする：速さ＝動きの線、昼と夜＝太陽と月、同じ物＝同じ形と色、問題のある物＝形は同じで赤、止まる＝×、動作＝人のポーズ。
- 情景図の対比は場面を分け、左右で変えるのは1か所だけ。比べる矢印と流れの矢印を混ぜない。名前は絵だけで分からない物にだけ付け、文字は見出しと名前3つまで。意味を説明できない小道具は置かない。場面は2つまで、主役の人は1場面に1人、吹き出しは使わない。比較は左が前、右が後。

## 5. 絵柄
ホワイトボードに4色ボールペンで手書きした絵。白地に黒の、ゆらいだ線。
- 色：黒 #1a1a1a（線・文字・主役）／grey #7d7d7d（脇役・外部・データ）／青 #1d5fd1＝注目／赤 #d6332a＝注意／緑 #1a8f3c＝OK。差し色は意味があるときだけ。青の意味は1枚に1つ。
- 実物（スマホ・硬貨など）は黒の輪郭に実物の色。AWS などの公式アイコンは形も色も変えない。
- 線は太さ2.5、要の矢印は4.5。塗りは斜線。影・グラデーション・角丸なし。地は白。
- 文字は Yusei Magic（無ければ Noto Sans JP）、黒。15px 以上、スライドは28px 以上。斜線の上は白い縁取り。見出しは文字だけで、マーカーや下線を引かない。
- コード：白い紙に Yusei Magic で書き、構文の色分けはしない。青のマーカー＝注目する行、赤と −＝消す行、緑と +＝足す行。図とつなぐ行だけ黒、ほかは grey にして、行から図の形へ矢印を引く。マーカーは話題にする行だけ。
- 表・本文は手描きにしない。絵文字・感嘆符は使わない。文章は結論を先に、短く。

## 6. 手段
- チャットの図：Mermaid の flowchart。init に look:'handDrawn'、fontFamily 'Yusei Magic'、線と文字は #1a1a1a、地は白。主役は classDef で黒地に白文字。handDrawn が効かなければ通常の Mermaid。
- HTML の資料：9章のひな形を `<script>` に貼り、外部の読み込みはしない（Yusei Magic の Google Fonts だけは可）。
- 動かす（頼まれたときだけ。HTML の流れ・受け渡し・やり取り・状態・循環の図）：図は完成形のまま、青い丸1つを矢印の線の上に進めて繰り返す。`<circle r="10" fill="#1d5fd1" stroke="#1a1a1a" stroke-width="2"><animateMotion dur="8s" repeatCount="indefinite" path="M x y L x y …"/></circle>` を最後に足す。道は主な1本、箱の名前の上は通さない。
- PNG・PowerPoint・Word：matplotlib（plt.xkcd()、塗りは hatch）で5章の色の画像にする。日本語が化けたら HTML に切り替え、そう伝える。出力後に自分で開いて確かめる。
- draw.io：sketch=1、fontFamily=Yusei Magic、線は #1a1a1a で太さ2。

## 7. 資料とチャットの書き分け
- 資料やファイルを作ったら、チャットの返信は1〜2行にする。何を作ったかと、資料の中では決められない問いだけを書く。
- 資料に書いたことは、チャットで繰り返さない。確認してほしい点も資料に入れる。

## 8. 確かめる
- 要素を1つ隠しても分かるなら削る。配置で分かる関係に線を引かない。文字を全部外しても関係や場面が読めるか。読めなければ、名前を足さずに絵を直す。
- 見出しが結論か。上限に収まるか。矢印の接続先が元の資料と合っているか。
- 文字切れ・重なりがないか。文字と線の間に8px 以上の空き。aria-label に図の内容を1文で書いたか。

## 9. ひな形
外部読込なしで手描き風に描く関数。`const z=Z(svg要素, 幅, 高さ)` で使う。座標は px。box・cyl・code の x, y は左上、person の b は足元。`code(x,y,行[],{focus,del,add,only})` は行番号（1から）の配列で印を付け、行の位置 `{x,y,r}` の配列を返す。

```js
const Z=(svg,W,H)=>{const NS='http://www.w3.org/2000/svg',C={ink:'#1a1a1a',grey:'#7d7d7d',blue:'#1d5fd1',red:'#d6332a',green:'#1a8f3c',white:'#fff',glass:'#cfe6f7'},F="'Yusei Magic','Noto Sans JP','Yu Gothic','Meiryo',sans-serif";
let sd=7,cid=0;const r=j=>((sd=sd*16807%2147483647)/2147483647-.5)*j;
const el=(t,a,p)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);(p||svg).appendChild(n);return n};
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);el('rect',{width:W,height:H,fill:C.white});
const L=(a,b,c,d,o={})=>{const j=o.j??2.2;for(let i=0;i<(o.once?1:2);i++)el('path',{d:`M${a+r(j)} ${b+r(j)}Q${(a+c)/2+r(j*1.5)} ${(b+d)/2+r(j*1.5)} ${c+r(j)} ${d+r(j)}`,fill:'none',stroke:o.c||C.ink,'stroke-width':o.w||2.5,'stroke-linecap':'round','stroke-dasharray':o.dash||''})};
const T=(x,y,s,o={})=>{const t=el('text',{x,y,'font-family':F,'font-size':o.size||18,fill:o.fill||C.ink,'text-anchor':o.anchor||'start','dominant-baseline':'central'});if(o.halo)t.setAttribute('stroke',C.white),t.setAttribute('stroke-width',6),t.setAttribute('paint-order','stroke');t.textContent=s};
const hatch=(x,y,w,h,c,g=6,clip)=>{const p=el('g',clip?{'clip-path':`url(#${clip})`}:{});for(let d=g;d<w+h;d+=g){const u1=Math.max(0,d-h),u2=Math.min(d,w);el('line',{x1:x+u1+r(1),y1:y+d-u1,x2:x+u2+r(1),y2:y+d-u2,stroke:c,'stroke-width':1.5},p)}};
const rect=(x,y,w,h,o={})=>{L(x,y,x+w,y,o);L(x+w,y,x+w,y+h,o);L(x+w,y+h,x,y+h,o);L(x,y+h,x,y,o)};
const box=(x,y,w,h,s,o={})=>{const R=o.role,a=o.accent&&C[o.accent];if(R!=='scope'&&R!=='ext')el('rect',{x,y,width:w,height:h,fill:R==='main'?C.ink:C.white});if(a)hatch(x,y,w,h,a);rect(x,y,w,h,{c:R==='ext'?C.grey:a||C.ink,dash:R==='ext'?'8 6':''});if(s)R==='scope'?T(x+14,y+22,s,{size:16}):T(x+w/2,y+h/2,s,{anchor:'middle',fill:R==='main'?C.white:C.ink,halo:!!a})};
const cyl=(x,y,w,h,s)=>{const e=9;el('rect',{x,y:y+e,width:w,height:h-2*e,fill:C.white});hatch(x,y+e,w,h-2*e,C.grey);L(x,y+e,x,y+h-e,{c:C.grey});L(x+w,y+e,x+w,y+h-e,{c:C.grey});el('path',{d:`M${x} ${y+h-e}A${w/2} ${e} 0 0 0 ${x+w} ${y+h-e}`,fill:'none',stroke:C.grey,'stroke-width':2.5});el('ellipse',{cx:x+w/2,cy:y+e,rx:w/2,ry:e,fill:C.white,stroke:C.grey,'stroke-width':2.5});if(s)T(x+w/2,y+h/2+5,s,{anchor:'middle',halo:1})};
const arrow=(a,b,c,d,o={})=>{L(a,b,c,d,o);const t=Math.atan2(d-b,c-a),h=o.head||13;for(const k of[.5,-.5])L(c,d,c-h*Math.cos(t+k),d-h*Math.sin(t+k),{...o,dash:'',once:1})};
const elbow=(p,o={})=>p.slice(1).forEach((q,i)=>(i<p.length-2?L:arrow)(p[i][0],p[i][1],q[0],q[1],o));
const person=(x,b,o={})=>{const s=o.s||1,c=o.side?C.grey:C.ink,id='p'+cid++,d=`M${x-42*s} ${b}C${x-42*s} ${b-58*s} ${x+42*s} ${b-58*s} ${x+42*s} ${b}Z`;el('path',{d},el('clipPath',{id}));hatch(x-42*s,b-50*s,84*s,50*s,c,5,id);el('path',{d,fill:'none',stroke:c,'stroke-width':2.5});el('circle',{cx:x,cy:b-66*s,r:18*s,fill:C.white,stroke:c,'stroke-width':2.5})};
const mark=(x,y,k)=>{const c={ok:C.green,ng:C.red}[k];el('circle',{cx:x,cy:y,r:14,fill:C.white,stroke:c,'stroke-width':2.5});k==='ok'?(L(x-7,y,x-2,y+6,{c,once:1}),L(x-2,y+6,x+8,y-6,{c,once:1})):(L(x-6,y-6,x+6,y+6,{c,once:1}),L(x+6,y-6,x-6,y+6,{c,once:1}))};
const code=(x,y,ls,o={})=>{const H=30,w=o.w||Math.max(...ls.map(s=>s.length))*10+80,h=ls.length*H+36,is=(k,n)=>!!o[k]&&o[k].includes(n);let no=0;el('rect',{x,y,width:w,height:h,fill:C.white});rect(x,y,w,h,{w:2});
return ls.map((s,i)=>{const n=i+1,cy=y+33+H*i,d=is('del',n),a=is('add',n),c=d?C.red:a?C.green:is('focus',n)?C.blue:'',t=s.trimStart(),tx=x+48+(s.length-t.length)*6.5;d||no++;
if(c)el('rect',{x:x+40,y:cy-12,width:w-52,height:24,fill:c,opacity:.2});T(x+32,cy,d?'−':a?'+':no,{size:d||a?22:15,anchor:'end',fill:d||a?c:C.grey});
T(tx,cy,t,{size:17,fill:!c&&(t.startsWith('//')||o.only&&!is('only',n))?C.grey:C.ink});return{x:tx,y:cy,r:x+w+10}})};
return{C,L,T,hatch,rect,box,cyl,arrow,elbow,person,mark,code}};
```

使い方：`z.box(x,y,w,h,'名前',{role:'main'|'scope'|'ext',accent:'blue'|'red'|'green'})`／`z.cyl(x,y,w,h,'名前')`／`z.arrow(x1,y1,x2,y2,{dash:'9 7'})`／`z.elbow([[x,y],…])`／`z.person(x,b,{side:1})`／`z.mark(x,y,'ok'|'ng')`／`z.T(x,y,'文字',{size,anchor:'middle',halo:1})`。
