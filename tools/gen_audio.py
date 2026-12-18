"""Gera os áudios offline da Kate com a voz neural Kokoro.

Uso (precisa de kokoro-onnx, soundfile, ffmpeg e dos arquivos do modelo):
  node tools/list_audio.js > tools/audio_items.json
  python3 tools/gen_audio.py MODELO.onnx VOZES.bin
Cria audio/*.mp3 e audio.js (mapa texto -> arquivo). Arquivos que já existem são reaproveitados.
"""
import hashlib, json, os, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = json.load(open(os.path.join(ROOT, 'tools', 'audio_items.json')))
k = Kokoro(sys.argv[1], sys.argv[2])
os.makedirs(os.path.join(ROOT, 'audio'), exist_ok=True)

# emoção embutida no arquivo: velocidade da voz + ajuste de tom e volume no ffmpeg
MOOD = {
  'shout': dict(speed=1.12, pitch=1.10, vol=1.6),
  'irony': dict(speed=0.88, pitch=0.95, vol=1.0),
  'happy': dict(speed=1.0, pitch=1.03, vol=1.1),
  'normal': dict(speed=0.95, pitch=0.97, vol=1.0),
  'flirt': dict(speed=0.82, pitch=0.95, vol=1.0),
  'tip': dict(speed=1.0, pitch=0.97, vol=1.0),
}
# voz mais quente e grave: realça graves, suaviza agudos (menos "robô", mais "rádio da madrugada")
WARM = "bass=g=4:f=180,treble=g=-3:f=6000"
def speakable(t):
  # gritos estão em MAIÚSCULAS na tela; a voz lê melhor em minúsculas
  return t[0] + t[1:].lower() if t.isupper() else t

amap = {}
for it in items:
  key = it['lang'] + '|' + it['text']
  name = hashlib.md5((key + '|' + it['mood'] + '|v2').encode()).hexdigest()[:10] + '.mp3'
  out = os.path.join(ROOT, 'audio', name)
  amap[key] = 'audio/' + name
  if os.path.exists(out):
    continue
  m = dict(MOOD[it['mood']])
  # variação pequena e fixa por frase: soa menos robótico que velocidade sempre igual
  j = (int(name[:4], 16) % 9 - 4) / 100
  m['speed'] = round(m['speed'] * (1 + j), 3)
  voice, lang = ('pf_dora', 'pt-br') if it['lang'] == 'pt' else ('af_bella', 'en-us')
  s, sr = k.create(speakable(it['text']), voice=voice, speed=m['speed'], lang=lang)
  with tempfile.NamedTemporaryFile(suffix='.wav') as w:
    sf.write(w.name, s, sr)
    af = f"asetrate={int(sr*m['pitch'])},aresample={sr},atempo={1/m['pitch']:.4f},volume={m['vol']},"+(WARM+',' if it['mood']!='shout' else '')+f"alimiter=limit=0.95"
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-af', af, '-ac', '1', '-ar', '24000', '-b:a', '48k', out], check=True)
  print('ok', it['mood'], it['text'][:50])

used = set(v.split('/')[1] for v in amap.values())
for f0 in os.listdir(os.path.join(ROOT, 'audio')):
  if f0 not in used: os.remove(os.path.join(ROOT, 'audio', f0))
with open(os.path.join(ROOT, 'audio.js'), 'w') as f:
  f.write('// Gerado por tools/gen_audio.py. Mapa "idioma|texto" -> arquivo de áudio offline.\n')
  f.write('self.AUDIO = ' + json.dumps(amap, ensure_ascii=False, indent=0) + ';\n')
print(len(amap), 'áudios')
