// Lista tudo que a Kate fala com texto fixo, para gerar os áudios offline.
// Uso: node tools/list_audio.js > tools/audio_items.json
const fs = require('fs'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + '/../data.js', 'utf8') + ';this.COURSE=COURSE;this.LINES=LINES;', ctx);
const items = [];
const add = (lang, text, mood) => { if (!items.some(i => i.lang === lang && i.text === text)) items.push({ lang, text, mood }); };
ctx.COURSE.forEach(lv => lv.units.forEach(u => { add('pt', 'Lição: ' + u.t + '. Valendo.', 'normal'); u.p.forEach(p => add('en', p[0], 'normal')); }));
const MOODS = { wrong: 'shout', noheart: 'shout', right: 'irony', poke: 'irony', hello: 'irony', combo: 'happy', finish: 'happy' };
Object.entries(ctx.LINES).forEach(([cat, arr]) => arr.forEach(l => add('pt', l[0], MOODS[cat] || 'normal')));
// falas fixas usadas no app.js
[['O certo é:', 'normal'], ['Fugindo? Clássico.', 'irony'], ['ERROU, PORRA! O CERTO É:', 'shout'], ['Agora sim. Quase nativo.', 'irony'],
 ['Teste de voz. Um, dois, três.', 'normal'], ['EM INGLÊS! EU GAGUEJEI?', 'shout'], ['EM INGLÊS, PORRA! ISSO AQUI NÃO É CHURRASCO!', 'shout'],
 ['Sem chave da API eu não converso. Vai em Ajustes.', 'irony'], ['Não saiu som? Vai em Ajustes, Teste de som.', 'irony']].forEach(([t, m]) => add('pt', t, m));
add('en', 'Nice to meet you.', 'normal');
process.stdout.write(JSON.stringify(items, null, 1));
