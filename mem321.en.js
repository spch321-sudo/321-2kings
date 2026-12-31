/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321-2kings.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "2 Kings", MEM_REF = "2 Kings", MEM_ABBR = [], MEM_UNIT = "Chapter", MEM_APP = "321 2 Kings Study Notes";
const MEM_BANK = {
  1: { ask: ["How did the LORD’s angel challenge Ahaziah’s sending to inquire of Baal Zebub?", 3, 3], cloze: ["the god of Ekron", "no God"],
       keys: [["Ask", "Ahaziah is sick, yet he sends men to inquire of Baal Zebub, the god of Ekron", "1:1–8"], ["Fire", "The first two captains of fifty go up with their men, and fire comes down from the sky", "1:9–12"], ["Kneel", "The third captain of fifty falls on his knees and begs the man of God to let his life be precious in his sight", "1:13–18"]],
       pic: "A sickbed and a window; outside the window one road leads to the temple of another god; on the other road a prophet in a garment of hair stands on a hilltop." },
  2: { ask: ["Elijah asked Elisha what he should do for him. How did Elisha answer?", 9, 9], cloze: ["double portion", "be on me"],
       keys: [["Leaving", "Elijah is about to leave, and Elisha will not leave him", "2:1–8"], ["Receiving", "A chariot of fire and horses of fire separate the two, and Elijah goes up by a whirlwind into heaven", "2:9–12"], ["Rising", "Elisha takes up the mantle, strikes the waters of the Jordan, and asks, “Where is the LORD?”", "2:13–25"]],
       pic: "A mantle floats slowly down from the sky, a young man reaches out both hands to catch it, and the river in front of him parts to the two sides." },
  3: { ask: ["What did Elisha say the LORD wanted them to do in the valley?", 16, 17], cloze: ["full of trenches", "not see wind"],
       keys: [["Dry", "Three kings march out, and after seven days in the wilderness they come to where there is no water", "3:4–12"], ["Ditches", "The prophet says: “Make this valley full of trenches”", "3:13–20"], ["Blood", "The sun shines on the water, and the Moabites take it for blood", "3:21–27"]],
       pic: "A dry, cracked valley, where soldiers bend their backs and dig trenches one shovelful at a time; there is not a cloud on the horizon, yet water is already rising in the bottom of the trenches." },
  4: { ask: ["According to Elisha’s word to his servant, why can the twenty loaves be given to the people to eat, with some left over as well?", 43, 43], cloze: ["Give it to the people", "left over"],
       keys: [["Oil", "The widow has only one pot of oil, and the many empty containers she borrows are all filled", "4:1–7"], ["Son", "The Shunammite woman receives a son; the child dies and lives again", "4:8–37"], ["Bread", "The deadly stew becomes fit to eat, and twenty loaves feed a hundred men", "4:38–44"]],
       pic: "A row of empty containers, and one thin stream of oil pouring down; on the table by the wall lie twenty loaves of barley, with many people sitting around." },
  5: { ask: ["What did Naaman say after he was made clean?", 15, 15], cloze: ["I know", "no God"],
       keys: [["Small", "A little girl taken captive says that God’s prophet can heal him", "5:1–7"], ["Wash", "Naaman dips himself seven times in the Jordan and is made clean", "5:8–19"], ["Greed", "Gehazi runs after Naaman, greedy for the gift, and becomes a leper", "5:20–27"]],
       pic: "In the river a tall commander slowly sinks down seven times, and each time he comes up his skin is more like the skin of a child." },
  6: { ask: ["How did Elisha reassure his frightened servant?", 16, 16], cloze: ["Don’t be afraid", "more"],
       keys: [["Axe", "The borrowed ax head falls into the water; a stick is thrown in, and the ax head floats", "6:1–7"], ["Blind", "God strikes the Syrian troops with blindness; they are led into Samaria, and then given a feast", "6:8–23"], ["Besieged", "The king of Syria comes again and besieges the city, and the famine in Samaria is severe", "6:24–33"]],
       pic: "A whole mountain full of chariots of fire and horses of fire surrounds one tiny house; at the window a young man rubs his eyes, and slowly begins to smile." },
  7: { ask: ["What did the leprous men say to one another?", 9, 9], cloze: ["good news", "keep silent"],
       keys: [["Four", "Four leprous men at the entrance of the gate think of going into the camp to surrender", "7:3–5"], ["Report", "They find the camp empty, say they must not keep silent, and go back to report it", "7:6–11"], ["Trampled", "The captain who did not believe is trampled by the people; God’s word comes true to the letter", "7:17–20"]],
       pic: "Just at daybreak, four thin, weak men stand before an empty camp, and the food on the tables is still steaming; they turn around and run toward the city gate." },
  8: { ask: ["Why would the LORD still not destroy Judah?", 19, 19], cloze: ["not destroy Judah", "lamp"],
       keys: [["Land", "The Shunammite woman comes back after seven years, and the king restores her field and its fruits to her", "8:1–6"], ["Weeping", "Elisha looks at Hazael and weeps, because he knows the suffering that is coming", "8:7–15"], ["Lamp", "For David’s sake, God still gives a lamp to his children", "8:16–29"]],
       pic: "A dark house, with one small oil lamp quietly burning; outside the window the shadow of a great nation’s army comes nearer and nearer." },
  9: { ask: ["Whose spoken word did Jehu say had been fulfilled in what happened to Jezebel?", 36, 36], cloze: ["the LORD’s word", "the Tishbite"],
       keys: [["Anointing", "At Elisha’s command, a young prophet pours the oil on Jehu’s head", "9:1–13"], ["Killing", "Jehu drives his chariot to Jezreel, and both Joram and Ahaziah are struck down", "9:14–29"], ["Dogs", "The end of Jezebel fulfills the word spoken by Elijah", "9:30–37"]],
       pic: "A vial of oil is poured from a young man’s hand onto another man’s head; in the distance a chariot raises the dust as it charges toward the city." },
  10: { ask: ["What does the text say about how Jehu kept the law of the LORD?", 31, 31], cloze: ["with all his heart", "Jeroboam"],
       keys: [["Seventy", "On the seventy sons of Ahab’s house Jehu carries out the word that God had spoken", "10:1–17"], ["Temple", "By a scheme Jehu destroys the house of Baal and its priests", "10:18–28"], ["Half", "He removes Baal, yet does not depart from the golden calves; he does not walk with all his heart", "10:29–36"]],
       pic: "One temple lies in ruins, and beside it a golden calf still stands; a man stands between the two, and has looked at only one side." },
  11: { ask: ["Where was Joash hidden with his nurse, and for how long?", 3, 3], cloze: ["hidden", "six years"],
       keys: [["Usurp", "Athaliah destroys all the royal offspring and seizes the throne", "11:1–3"], ["Hide", "Joash is hidden in the LORD’s house six years", "11:4–12"], ["Install", "Jehoiada makes Joash king, and the people make a covenant with the LORD", "11:13–21"]],
       pic: "A small room in the temple with the curtain half drawn, where a little boy sleeps quietly; in the world outside the king is being changed, and he knows nothing about it." },
  12: { ask: ["During what time did Joash do that which was right in the LORD’s eyes?", 2, 2], cloze: ["instructed him", "right"],
       keys: [["Repair", "Joash sets out to repair the house; a chest collects the money, and the workmen deal faithfully", "12:4–16"], ["Gold", "Hazael comes up to attack, and Joash sends the gold of the temple and the palace to the enemy", "12:17–18"], ["Murder", "The servants of Joash turn against him and kill him", "12:19–21"]],
       pic: "A repaired temple, with a chest full of money before its door; later the storeroom door of the same temple is opened, and someone hands the gold to a stranger outside." },
  13: { ask: ["Why did the LORD still have compassion on Israel and favor them, and would not destroy them?", 23, 23], cloze: ["covenant", "had compassion on them"],
       keys: [["Arrow", "As Elisha is dying he tells the king to take bow and arrows, and the arrow of victory is shot", "13:14–17"], ["Three", "The king strikes the ground three times and stops; the man of God says he should have struck five or six times", "13:18–19"], ["Bone", "After Elisha has died, his bones bring a dead man back to life", "13:20–25"]],
       pic: "An old prophet lies on his bed, his hands laid on the young king’s hands; out of the window to the east, an arrow is flying." },
  14: { ask: ["What does Jehoash say happened to Amaziah after he struck Edom?", 10, 10], cloze: ["your heart has lifted you up", "stay at home"],
       keys: [["War", "Amaziah defeats Edom and sends a challenge to the king of Israel", "14:1–11"], ["Pride", "Jehoash replies: your heart has lifted you up; why should you meddle to your harm?", "14:8–16"], ["Jonah", "In the days of Jeroboam II in the northern kingdom, God speaks by the prophet Jonah", "14:23–29"]],
       pic: "A victory feast has just ended, and in the banquet hall a man lifts his hand to write a challenge to war; his shadow on the wall is far taller than he is." },
  15: { ask: ["The LORD told Jehu that his sons would sit on the throne of Israel to which generation?", 12, 12], cloze: ["fourth generation", "it came to pass"],
       keys: [["Leprosy", "Azariah king of Judah becomes a leper and lives in a separate house", "15:1–7"], ["Murder", "Five kings of Israel follow one another, and several are murdered by usurpers", "15:8–31"], ["Revolving", "The throne of Israel is like a revolving door, one king replacing another", "15:8–31"]],
       pic: "A revolving door, and at every turn a crown falls off; beside the door a man sits in a house set apart, still troubled over the affairs of the kingdom." },
  16: { ask: ["What did Ahaz say when he sent messengers to the king of Assyria?", 7, 7], cloze: ["your servant", "save me"],
       keys: [["Fear", "Ahaz is afraid of Syria and Israel, and calls on the king of Assyria to save him", "16:1–9"], ["Copy", "He sees an altar at Damascus and has the priest build a copy of it", "16:10–16"], ["Swap", "He also moves the LORD’s bronze altar aside and changes the furnishings of the house", "16:17–20"]],
       pic: "A man stands before someone else’s altar, pen and paper in hand, carefully drawing its pattern; behind him the true altar is quietly carried off to one side." },
  17: { ask: ["According to the text, how did the people of Israel respond to the LORD’s word?", 14, 14], cloze: ["would not listen", "hardened their neck"],
       keys: [["Fall", "In the days of Hoshea, Assyria takes Samaria, and Israel is carried away", "17:1–6"], ["Cause", "Why did it fall? Because they sinned against the LORD and would not listen to the warnings of the prophets", "17:7–23"], ["Mixed", "Foreign peoples are moved in; they fear the LORD, and also serve their own gods", "17:24–41"]],
       pic: "A city gate falls, and the people of the city are driven out onto a long road; behind the city a long scroll records the prophets’ cries, again and again." },
  18: { ask: ["What question did Rabshakeh ask the people of Judah?", 20, 20], cloze: ["trust", "rebelled"],
       keys: [["Remove", "Hezekiah removes the high places and breaks in pieces the bronze serpent that Moses had made", "18:1–8"], ["Trust", "Hezekiah trusts in the LORD, and no king is like him", "18:5–16"], ["Ask", "Rabshakeh stands below the wall and asks: on whom do you trust?", "18:17–37"]],
       pic: "On the wall the people stand in silence; below the wall a tall envoy calls out in a loud voice, asking one question." },
  19: { ask: ["What did Hezekiah do after he received the letter from the hand of the messengers and read it?", 14, 14], cloze: ["letter", "spread"],
       keys: [["Tear", "Hezekiah tears his clothes and puts on sackcloth, goes into the LORD’s house, and sends men to inquire of Isaiah", "19:1–7"], ["Pray", "He spreads the letter before the LORD and prays to the LORD", "19:8–19"], ["Strike", "The LORD’s angel strikes one hundred eighty-five thousand in the camp of the Assyrians; the king of Assyria goes home and is killed", "19:35–37"]],
       pic: "A man kneels in the temple, with a long letter spread open in front of him; in the sky a beam of light passes silently over the whole city." },
  20: { ask: ["How did the LORD respond to Hezekiah’s prayer and tears?", 5, 5], cloze: ["prayer", "tears"],
       keys: [["Sickness", "Hezekiah is sick and dying, and he turns his face to the wall and prays", "20:1–7"], ["Retreat", "The shadow goes back ten steps, as the sign that God has heard", "20:8–11"], ["Show-off", "Envoys from Babylon come to visit, and Hezekiah shows them his storehouse of treasures", "20:12–21"]],
       pic: "A man faces the wall, and his tears fall to the floor; outside the window the shadow of the sun is slowly moving backward." },
  21: { ask: ["What does the LORD say he will do to Jerusalem?", 13, 13], cloze: ["line", "wipe"],
       keys: [["Evil", "Manasseh reigns fifty-five years, builds the high places again, and builds altars in the LORD’s house", "21:1–9"], ["Install", "By the prophets the LORD declares judgment: he will wipe Jerusalem clean", "21:10–18"], ["Fix", "Amon does as his father did and is killed by his servants; the people of the land make Josiah king", "21:19–26"]],
       pic: "The courts of a temple are crowded with altars that do not belong to God; on the temple wall a line of writing slowly appears: I will wipe this city as a man wipes a dish." },
  22: { ask: ["How did the king react when he heard the words of the book of the law?", 11, 11], cloze: ["book of the law", "tore his clothes"],
       keys: [["Repair", "In the eighteenth year of Josiah, he sends men to repair the LORD’s house", "22:1–7"], ["Book", "Hilkiah the high priest finds the book of the law in the house, and the scribe reads it to the king", "22:8–13"], ["Weep", "The prophetess Huldah says: your heart was tender and you wept before me, and I have heard you", "22:14–20"]],
       pic: "On the site where the temple is being repaired, a dust-covered scroll is pulled out of a crack in the wall; a young king takes the scroll, and his tears fall on the words." },
  23: { ask: ["How does the text describe the way Josiah turned to the LORD?", 25, 25], cloze: ["with all his heart, and with all his soul, and with all his might", "all the law of Moses"],
       keys: [["Covenant", "Josiah reads the book of the covenant in the hearing of all the people, and makes a covenant to walk after the LORD", "23:1–3"], ["Tear Down", "He destroys the vessels made for Baal and the Asherah, and cleanses the temple and the whole land", "23:4–20"], ["Still", "The Passover is kept; yet God’s wrath still does not turn away", "23:21–37"]],
       pic: "A king stands by the pillar, facing the people and reading from a scroll; outside the temple, heaps of torn-down idols are burning; yet the clouds on the horizon still have not cleared." },
  24: { ask: ["Which bands did the LORD send against Jehoiakim?", 2, 2], cloze: ["sent against him", "the prophets"],
       keys: [["Rebel", "Jehoiakim serves Babylon for three years, and then rebels", "24:1–7"], ["Exile", "Jehoiachin goes out and surrenders, and the king of Babylon carries away ten thousand captives", "24:8–17"], ["Empty", "The treasures of the temple and the palace are carried off, and Jerusalem is emptied out", "24:13–20"]],
       pic: "A long line of people walks out of the city gate with bundles on their shoulders; the gold vessels in the temple are carried away one by one, and only empty shelves are left." },
  25: { ask: ["How did the king of Babylon treat Jehoiachin, the captive king of Judah?", 27, 27], cloze: ["Lifting up the head", "out of prison"],
       keys: [["Siege", "Zedekiah rebels, and the king of Babylon besieges Jerusalem", "25:1–7"], ["Burn", "The captain of the guard burns the temple, the king’s house and the houses, and breaks down the walls", "25:8–21"], ["Out", "Jehoiachin is brought out of prison, and has food every day", "25:27–30"]],
       pic: "A burned city; far away outside it, the door of a small prison cell is opened, and a man slowly lifts up his head and sees the light." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
