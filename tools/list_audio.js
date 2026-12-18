// Lista tudo que a Kate fala com texto fixo, para gerar os áudios offline.
// Uso: node tools/list_audio.js > tools/audio_items.json
const fs = require('fs'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + '/../data.js', 'utf8') + ';this.COURSE=COURSE;this.LINES=LINES;this.UNIT_LINES=UNIT_LINES;', ctx);
const items = [];
const add = (lang, text, mood) => { if (!items.some(i => i.lang === lang && i.text === text)) items.push({ lang, text, mood }); };
ctx.COURSE.forEach(lv => lv.units.forEach(u => { add('pt', u.i, 'irony'); u.p.forEach(p => { add('en', p[0], 'normal'); if (p[2]) add('pt', p[2], 'tip'); }); }));
let n2 = 0; const rnd2 = () => (n2++ % 2 ? 'flirt' : 'irony');
const MOODS = { wrong: 'shout', noheart: 'shout', drag: 'shout', right: 'irony', poke: 'irony', hello: 'irony', idle: 'irony', learnStart: 'irony', quit: 'irony', combo: 'happy', finish: 'happy', dance: 'happy', cafune: 'flirt', swipe: 'flirt' };
Object.entries(ctx.LINES).forEach(([cat, arr]) => arr.forEach(l => add('pt', l[0], MOODS[cat] || 'normal')));
Object.values(ctx.UNIT_LINES).forEach(b => { b.ok.forEach(x => add('pt', x[0], rnd2('ok'))); b.ko.forEach(x => add('pt', x[0], 'shout')); });
// falas fixas usadas no app.js
[['O certo é:', 'normal'], ['Fugindo? Clássico.', 'irony'], ['ERROU, PORRA! O CERTO É:', 'shout'], ['Agora sim. Quase nativo.', 'irony'],
 ['Teste de voz. Um, dois, três.', 'normal'], ['EM INGLÊS! EU GAGUEJEI?', 'shout'], ['EM INGLÊS, PORRA! ISSO AQUI NÃO É CHURRASCO!', 'shout'],
 ['Sem chave da API eu não converso. Vai em Ajustes.', 'irony'], ['Não saiu som? Vai em Ajustes, Teste de som.', 'irony'], ['Gostou do meu visual novo? Agora estuda.', 'flirt']].forEach(([t, m]) => add('pt', t, m));
add('en', 'Nice to meet you.', 'normal');
process.stdout.write(JSON.stringify(items, null, 1));
