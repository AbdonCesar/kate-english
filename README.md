# Kate English Coach

App instalável (PWA) para brasileiros aprenderem a falar inglês com a Kate, uma pin-up metida de desenho sem paciência.

- Trilha do básico (A1) ao avançado (B2): 16 lições, com repetir em voz alta, ouvir, escolher e traduzir.
- A Kate fala em português do Brasil, grita quando você erra e é irônica quando você acerta.
- Conversa livre com IA (opcional): cole sua chave da API da Anthropic em Ajustes. Ela fica salva só no aparelho.

## Voz offline

Todas as frases das lições e as falas da Kate têm áudio gravado em `audio/` (voz neural Kokoro: `pf_dora` em português, `af_heart` em inglês), com a emoção embutida (grito, ironia). O app guarda tudo no celular e fala sem internet. Só a Conversa livre com IA usa voz online.

Para regerar depois de mudar `data.js`:

```
node tools/list_audio.js > tools/audio_items.json
python3 tools/gen_audio.py kokoro-v1.0.onnx voices-v1.0.bin
```

Modelo: huggingface.co/fastrtc/kokoro-onnx. Requer `pip install kokoro-onnx soundfile` e ffmpeg.

Funciona melhor no Chrome para Android. Para instalar: menu ⋮ → Adicionar à tela inicial.

Arquivos: `index.html` (tela), `style.css`, `app.js` (lógica), `data.js` (lições e falas da Kate), `audio.js` + `audio/` (voz gravada), `sw.js` (offline), `manifest.json`.

## Como a lição funciona
1. **Aula**: a Kate apresenta a unidade e explica cada frase (inglês, tradução e dica), com Ouvir, Devagar e Explicação.
2. **Exercícios**: ouvir, falar, múltipla escolha e tradução. Errou, ela grita.

## Mexa na Kate
Toque = provoca · dois toques = dança · segurar = cafuné · arrastar = ela se irrita · os olhos seguem o dedo.

## Mascote personalizada
Em Ajustes, "Usar minha imagem" troca a mascote por uma imagem do seu celular. Fica salva só no aparelho (localStorage) e nunca é enviada ao repositório.

## Poses da Kate
`kate/*.webp`: personagem original gerada no Canva (base, piscada, língua, mordida, lambida, apontando), ampliada 4x com Real-ESRGAN anime; careta, beijo, facepalm, grito, comemoração e cara de safada gerados no Figma. O dedo do meio (barrado pelo filtro do Canva) usa a pose de grito + adesivo.
