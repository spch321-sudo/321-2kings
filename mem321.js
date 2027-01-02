/* 321聖經講義 · 記在心裡（mem321.js，列王紀下）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["耶和華的使者怎樣責問亞哈謝去問巴力‧西卜？",3,3], cloze: ["以革倫神","沒有神"],
       keys: [["問","亞哈謝病了，卻差人去問以革倫的神巴力‧西卜","1:1–8"],["火","前兩位五十夫長帶人上去，火從天降下","1:9–12"],["跪","第三位五十夫長雙膝跪下，求神人看他的性命為寶貴","1:13–18"]],
       pic: "一張病床，一扇窗，窗外一條路通往別的神廟；另一條路上，一位披著毛衣的先知站在山頂。" },
  2: { ask: ["以利亞問以利沙要他為他做甚麼，以利沙怎樣回答？",9,9], cloze: ["加倍","感動我"],
       keys: [["離","以利亞要離開，以利沙不肯離開他","2:1–8"],["接","火車火馬隔開二人，以利亞乘旋風升天","2:9–12"],["起","以利沙拾起外衣，打約旦河水，問：耶和華在哪裡","2:13–25"]],
       pic: "一件外衣從天上緩緩落下，一個年輕人伸出雙手接住，河水在他前面向兩邊分開。" },
  3: { ask: ["以利沙說耶和華要他們在谷中怎樣做？",16,17], cloze: ["滿處挖溝","不見風"],
       keys: [["乾","三王出兵，在曠野七天走到沒有水的地方","3:4–12"],["溝","先知說：你們要在這谷中滿處挖溝","3:13–20"],["血","日光照在水上，摩押人以為是血","3:21–27"]],
       pic: "一片乾裂的谷，士兵們彎著腰一鏟一鏟地挖溝；天邊沒有雲，溝底卻已有水在漲起來。" },
  4: { ask: ["以利沙對僕人說，二十個餅為甚麼可以給眾人吃，並且還有剩下？",43,43], cloze: ["給眾人吃","還剩下"],
       keys: [["油","寡婦只有一瓶油，借了許多空器皿都倒滿了","4:1–7"],["子","書念婦人得了兒子，孩子死了又活了","4:8–37"],["餅","毒湯變得可吃，二十個餅餵飽一百人","4:38–44"]],
       pic: "一排空瓶子，一瓶細細的油在往下倒；牆邊的桌上，擺著二十個大麥餅，周圍坐著許多人。" },
  5: { ask: ["乃縵得了潔淨以後，說了甚麼？",15,15], cloze: ["如今我知道","沒有神"],
       keys: [["小","被擄來的小女子，說出神的先知能治好","5:1–7"],["洗","乃縵在約旦河沐浴七回，得了潔淨","5:8–19"],["貪","基哈西追上乃縵，貪圖禮物，長了大痲瘋","5:20–27"]],
       pic: "河水中，一位高大的元帥緩緩沉下去七次，每一次起來，皮膚都更像一個孩子的皮膚。" },
  6: { ask: ["以利沙怎樣安慰害怕的僕人？",16,16], cloze: ["不要懼怕","更多"],
       keys: [["斧","借來的斧頭掉進水裡，木頭一拋，斧頭浮起","6:1–7"],["盲","神使亞蘭兵眼目昏迷，被領進撒馬利亞，又受款待","6:8–23"],["圍","亞蘭王再來圍城，撒馬利亞饑荒嚴重","6:24–33"]],
       pic: "滿山的火車火馬圍著一座小小的房子，窗邊一個年輕人揉著眼睛，慢慢笑了。" },
  7: { ask: ["長大痲瘋的人彼此說了甚麼？",9,9], cloze: ["好信息","不作聲"],
       keys: [["四","城門口四個長大痲瘋的人，想到進營去投降","7:3–5"],["報","他們發現空營，說：我們不能不作聲，回去報信","7:6–11"],["踩","不信的軍長被眾人踐踏，神的話一字不差","7:17–20"]],
       pic: "天剛亮，四個瘦弱的人站在一座空的營盤前，桌上的食物還冒著熱氣；他們轉身，向城門跑去。" },
  8: { ask: ["耶和華為甚麼仍不肯滅絕猶大？",19,19], cloze: ["不肯滅絕猶大","燈光"],
       keys: [["地","書念婦人七年後回來，王把田地與出產還給她","8:1–6"],["哭","以利沙看著哈薛哭了，因為知道將來的苦難","8:7–15"],["燈","因大衛的緣故，神仍賜燈光給他的子孫","8:16–29"]],
       pic: "一座黑暗的屋子，一盞小油燈靜靜亮著；窗外，大國的軍隊影子越來越近。" },
  9: { ask: ["耶戶說耶洗別的事正應驗了誰所說的話？",36,36], cloze: ["應驗","提斯比人"],
       keys: [["膏","少年先知奉以利沙的命，把膏油倒在耶戶頭上","9:1–13"],["殺","耶戶趕車到耶斯列，約蘭在這裡被射死，亞哈謝逃到米吉多而死","9:14–29"],["狗","耶洗別的結局，應驗以利亞所說的話","9:30–37"]],
       pic: "一瓶油從少年的手中倒在另一個人頭上；遠處，一輛戰車揚起塵土，正往城的方向衝去。" },
  10: { ask: ["經文怎樣評論耶戶遵守耶和華的律法？",31,31], cloze: ["不盡心","耶羅波安"],
       keys: [["七十","耶戶對亞哈家的七十個兒子，執行了神所說的話","10:1–17"],["廟","耶戶設計，滅了巴力的廟與祭司","10:18–28"],["半","除去巴力，卻不離開金牛犢；不盡心遵行","10:29–36"]],
       pic: "一座倒塌的廟，旁邊另一座金牛犢還立著；一個人站在兩者之間，只看了一邊。" },
  11: { ask: ["約阿施和他的乳母被藏在哪裡，共有多久？",3,3], cloze: ["藏在","六年"],
       keys: [["篡","亞她利雅殺盡王室，篡了國位","11:1–3"],["藏","約阿施在耶和華的殿裡被藏了六年","11:4–12"],["立","耶何耶大立約阿施作王，眾人與耶和華立約","11:13–21"]],
       pic: "殿裡一間小房間，窗簾半掩，一個小男孩安靜地睡著；外面的世界正在換王，他一無所知。" },
  12: { ask: ["約阿施在甚麼時候行耶和華眼中看為正的事？",2,2], cloze: ["教訓他","為正的事"],
       keys: [["修","約阿施要修殿，櫃子收銀，工人誠實辦事","12:4–16"],["金","哈薛來攻打，約阿施把殿與宮的金子送給敵人","12:17–18"],["殺","約阿施的臣僕背叛，把他殺了","12:19–21"]],
       pic: "一座修好的殿，門前一個櫃子裝滿了銀子；後來，同一座殿的倉庫門被打開，有人把金子遞給門外的陌生人。" },
  13: { ask: ["耶和華為甚麼仍憐恤、眷顧以色列人，不肯滅盡他們？",23,23], cloze: ["所立的約","憐恤他們"],
       keys: [["箭","以利沙臨終，叫王取弓箭，射出得勝的箭","13:14–17"],["三","王打地三次便停止，神人說應當打五六次","13:18–19"],["骨","以利沙死後，骸骨使死人復活","13:20–25"]],
       pic: "一位老先知躺在床上，手按在年輕王的手上；窗外朝東，一支箭正飛出去。" },
  14: { ask: ["約阿施說亞瑪謝打敗了以東人以後怎樣？",10,10], cloze: ["心高氣傲","安居"],
       keys: [["戰","亞瑪謝打敗以東，向以色列王下戰書","14:1–11"],["傲","約阿施回信說：你心高氣傲，為何要惹禍","14:8–16"],["約拿","在北國耶羅波安二世的時代，神藉先知約拿說話","14:23–29"]],
       pic: "一場剛結束的慶功宴，宴會廳裡一個人舉起手寫戰書；牆上的影子，比他本人高大得多。" },
  15: { ask: ["耶和華對耶戶說，他的子孫必坐以色列的國位到第幾代？",12,12], cloze: ["四代","應驗"],
       keys: [["痲","猶大王亞撒利雅長大痲瘋，住在別的宮裡","15:1–7"],["殺","以色列五王更迭，多位被篡位殺害","15:8–31"],["旋","以色列王位像旋轉門，一個換過一個","15:8–31"]],
       pic: "一個旋轉門，每轉一圈就有一頂冠冕掉下來；門的旁邊，一個人坐在隔離的屋子裡，仍在為國事操心。" },
  16: { ask: ["亞哈斯差遣使者見亞述王時說了甚麼？",7,7], cloze: ["你的僕人","救我脫離"],
       keys: [["懼","亞哈斯怕亞蘭與以色列，向亞述王求救","16:1–9"],["抄","他在大馬士革看見一座壇，叫祭司照樣抄一座","16:10–16"],["換","他又把耶和華的銅壇挪開，換掉殿裡的器物","16:17–20"]],
       pic: "一個人站在別人的神壇前，手裡拿著紙筆，仔細畫下它的樣子；他身後，真正的壇安靜地被搬到一邊。" },
  17: { ask: ["經文說，以色列人對耶和華的話怎樣？",14,14], cloze: ["不聽從","硬著頸項"],
       keys: [["亡","何細亞時，亞述攻取撒馬利亞，以色列人被擄","17:1–6"],["因","為甚麼亡？因得罪耶和華，不聽先知勸戒","17:7–23"],["雜","外族人遷來，又懼怕耶和華，又事奉自己的神","17:24–41"]],
       pic: "一座城門倒下，城裡的百姓被趕上遠行的路；城後面，一幅長長的卷軸，寫著先知們一次又一次的呼喊。" },
  18: { ask: ["拉伯沙基問猶大人甚麼問題？",20,20], cloze: ["倚靠誰","背叛我"],
       keys: [["除","希西家除去邱壇，打碎摩西所造的銅蛇","18:1–8"],["倚","希西家倚靠耶和華，沒有一個王及他","18:5–16"],["問","拉伯沙基站在城牆下問：你倚靠誰","18:17–37"]],
       pic: "城牆上，百姓靜默站著；城牆下，一個高大的使者用響亮的聲音喊話，問一個問題。" },
  19: { ask: ["希西家從使者手裡接過書信，看完以後做了甚麼？",14,14], cloze: ["書信","展開"],
       keys: [["撕","希西家撕衣披麻，入殿並差人求問以賽亞","19:1–7"],["禱","把書信展開在耶和華面前，向耶和華禱告","19:8–19"],["殺","耶和華的使者殺了亞述營中十八萬五千人，亞述王回去被殺","19:35–37"]],
       pic: "一個人跪在殿裡，面前攤開一張長長的信；天上有一道光，悄悄越過整座城。" },
  20: { ask: ["耶和華怎樣回應希西家的禱告與眼淚？",5,5], cloze: ["禱告","眼淚"],
       keys: [["病","希西家病得要死，轉臉朝牆禱告","20:1–7"],["退","日影退後十度，作神應允的憑據","20:8–11"],["炫","巴比倫使者來訪，希西家把寶庫給他們看","20:12–21"]],
       pic: "一個人面向牆，淚水落在地上；窗外的日影正慢慢往回走。" },
  21: { ask: ["耶和華說他要怎樣對待耶路撒冷？",13,13], cloze: ["準繩","擦淨"],
       keys: [["惡","瑪拿西作王五十五年，重建邱壇，在殿裡築壇","21:1–9"],["擦","耶和華藉先知宣告審判，要擦淨耶路撒冷","21:10–18"],["立","亞們效法父親，被臣僕殺死，國民立約西亞","21:19–26"]],
       pic: "一座殿的院子裡，立滿了不屬神的壇；殿牆上，一行字正慢慢出現：我必擦淨這城，如人擦盤。" },
  22: { ask: ["王聽見律法書上的話，怎麼反應？",11,11], cloze: ["律法書","撕裂衣服"],
       keys: [["修","約西亞十八年，差人修理耶和華殿","22:1–7"],["書","大祭司希勒家在殿裡得了律法書，書記念給王聽","22:8–13"],["哭","女先知戶勒大說：你心裡敬服，向我哭泣，我應允你","22:14–20"]],
       pic: "修殿的工地上，一卷滿是灰塵的書從牆縫裡被取出來；一個年輕的王接過書，眼淚掉在字上。" },
  23: { ask: ["經文怎樣說約西亞歸向耶和華的情形？",25,25], cloze: ["盡心、盡性、盡力","摩西的一切律法"],
       keys: [["約","約西亞把約書念給眾人聽，立約順從耶和華","23:1–3"],["拆","拆毀巴力與亞舍拉的器具，潔淨殿與全國","23:4–20"],["仍","守逾越節；然而神的怒氣仍不止息","23:21–37"]],
       pic: "一個王站在柱旁，面向百姓念一卷書；殿外，一堆堆被拆下的偶像正在燒著；天邊的雲卻依舊沒有散。" },
  24: { ask: ["耶和華使哪些軍來攻擊約雅敬？",2,2], cloze: ["攻擊約雅敬","眾先知"],
       keys: [["反","約雅敬服事巴比倫三年，然後背叛","24:1–7"],["擄","約雅斤出降，巴比倫王擄去一萬人","24:8–17"],["空","殿與宮的寶物被拿去，耶路撒冷被搬空","24:13–20"]],
       pic: "一長列的人走出城門，肩上扛著包袱；殿裡的金器一件一件被抬走，只剩空空的架子。" },
  25: { ask: ["巴比倫王怎樣待被擄的猶大王約雅斤？",27,27], cloze: ["抬頭","出監"],
       keys: [["圍","西底家背叛，巴比倫王圍困耶路撒冷","25:1–7"],["焚","護衛長焚燒殿、王宮與房屋，拆毀城牆","25:8–21"],["出","約雅斤被提出監，日日有食物","25:27–30"]],
       pic: "一座燒毀的城；城外遠方一間小牢房，門被打開，一個人慢慢抬起頭，看見光。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^王下/, '列王紀下 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '列王紀下 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【列王紀下 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321列王紀下講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
