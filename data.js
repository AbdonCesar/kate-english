// Conteúdo do curso. Cada unidade é uma lista de pares [inglês, português].
// Os exercícios (repetir, ouvir, escolher, traduzir) são gerados a partir dos pares.
const COURSE = [
  { level: 'Básico', tag: 'A1', units: [
    { t: 'Cumprimentos', p: [
      ['Hello, how are you?', 'Olá, como vai?'],
      ["I'm fine, thank you.", 'Estou bem, obrigado.'],
      ['My name is Roberto.', 'Meu nome é Roberto.'],
      ['Nice to meet you.', 'Prazer em conhecer você.'],
      ['Good morning.', 'Bom dia.'],
      ['See you tomorrow.', 'Até amanhã.']]},
    { t: 'Sobre mim', p: [
      ['I am from Brazil.', 'Eu sou do Brasil.'],
      ['I am forty-three years old.', 'Eu tenho quarenta e três anos.'],
      ['I work in technology.', 'Eu trabalho com tecnologia.'],
      ['I like coffee.', 'Eu gosto de café.'],
      ['I speak a little English.', 'Eu falo um pouco de inglês.'],
      ["I don't understand.", 'Eu não entendo.']]},
    { t: 'Números e horas', p: [
      ['What time is it?', 'Que horas são?'],
      ["It's three o'clock.", 'São três horas.'],
      ['The meeting is at ten.', 'A reunião é às dez.'],
      ['I need five minutes.', 'Preciso de cinco minutos.'],
      ['How much is it?', 'Quanto custa?'],
      ['Today is Monday.', 'Hoje é segunda-feira.']]},
    { t: 'Sobrevivência', p: [
      ['Can you repeat, please?', 'Pode repetir, por favor?'],
      ['Speak slowly, please.', 'Fale devagar, por favor.'],
      ['Where is the bathroom?', 'Onde fica o banheiro?'],
      ["I'm sorry, I'm late.", 'Desculpe, estou atrasado.'],
      ['Thank you very much.', 'Muito obrigado.'],
      ['Excuse me.', 'Com licença.']]}
  ]},
  { level: 'Elementar', tag: 'A2', units: [
    { t: 'Rotina', p: [
      ['I wake up at six.', 'Eu acordo às seis.'],
      ['I usually work from home.', 'Eu geralmente trabalho de casa.'],
      ['I have a lot of meetings.', 'Eu tenho muitas reuniões.'],
      ['I go to the gym on Mondays.', 'Eu vou à academia às segundas.'],
      ["I'm tired today.", 'Estou cansado hoje.'],
      ['What do you do?', 'O que você faz?']]},
    { t: 'Passado', p: [
      ['I traveled last week.', 'Eu viajei semana passada.'],
      ['Yesterday I worked a lot.', 'Ontem eu trabalhei muito.'],
      ['Did you get my email?', 'Você recebeu meu e-mail?'],
      ["I didn't see the message.", 'Eu não vi a mensagem.'],
      ['We had a good meeting.', 'Tivemos uma boa reunião.'],
      ['Where did you go?', 'Aonde você foi?']]},
    { t: 'Viagem', p: [
      ['I have a reservation.', 'Eu tenho uma reserva.'],
      ["I'd like a window seat.", 'Eu gostaria de um assento na janela.'],
      ['Is breakfast included?', 'O café da manhã está incluído?'],
      ['My flight was cancelled.', 'Meu voo foi cancelado.'],
      ['How do I get downtown?', 'Como eu chego ao centro?'],
      ['Can I have the check, please?', 'A conta, por favor.']]},
    { t: 'Restaurante e compras', p: [
      ["I'd like a coffee, please.", 'Eu gostaria de um café, por favor.'],
      ['Do you have a table for two?', 'Vocês têm mesa para dois?'],
      ['Can I pay by card?', 'Posso pagar com cartão?'],
      ['This is too expensive.', 'Isso é caro demais.'],
      ['What do you recommend?', 'O que você recomenda?'],
      ["I'm just looking, thanks.", 'Só estou olhando, obrigado.']]}
  ]},
  { level: 'Intermediário', tag: 'B1', units: [
    { t: 'Reuniões', p: [
      ["Let's get started.", 'Vamos começar.'],
      ['Could you share your screen?', 'Você pode compartilhar sua tela?'],
      ['Let me walk you through the next steps.', 'Deixe-me explicar os próximos passos.'],
      ['Does that make sense?', 'Faz sentido?'],
      ["I'll follow up by email.", 'Vou dar retorno por e-mail.'],
      ["Let's schedule a call next week.", 'Vamos marcar uma ligação semana que vem.']]},
    { t: 'Implantação com cliente', p: [
      ['The rollout will take three weeks.', 'A implantação vai levar três semanas.'],
      ['We need to set up the travel policy.', 'Precisamos configurar a política de viagens.'],
      ['Who is responsible for approvals?', 'Quem é responsável pelas aprovações?'],
      ["We'll train your team on Friday.", 'Vamos treinar sua equipe na sexta.'],
      ['Is this deadline realistic?', 'Esse prazo é realista?'],
      ["Let's go live on the first of the month.", 'Vamos entrar em produção no dia primeiro.']]},
    { t: 'Resolvendo problemas', p: [
      ['I completely understand your concern.', 'Eu entendo totalmente sua preocupação.'],
      ["We're looking into it right now.", 'Estamos verificando isso agora mesmo.'],
      ["I'll keep you posted.", 'Vou te mantendo informado.'],
      ["It won't happen again.", 'Não vai acontecer de novo.'],
      ['Could you send me a screenshot?', 'Você pode me mandar um print?'],
      ['Thanks for your patience.', 'Obrigado pela paciência.']]},
    { t: 'Dando opinião', p: [
      ["In my opinion, it's a good idea.", 'Na minha opinião, é uma boa ideia.'],
      ["I'm not sure about that.", 'Não tenho certeza disso.'],
      ['I agree with you.', 'Concordo com você.'],
      ["That's a fair point.", 'É um argumento válido.'],
      ['What do you think?', 'O que você acha?'],
      ['It depends on the budget.', 'Depende do orçamento.']]}
  ]},
  { level: 'Avançado', tag: 'B2', units: [
    { t: 'Negociação', p: [
      ["We're willing to offer a discount.", 'Estamos dispostos a oferecer um desconto.'],
      ["That's the best we can do.", 'É o melhor que podemos fazer.'],
      ["Let's meet halfway.", 'Vamos chegar a um meio-termo.'],
      ['Can we revisit the terms?', 'Podemos rever os termos?'],
      ["I'll need to run it by my manager.", 'Vou precisar passar isso pelo meu gestor.'],
      ['We have a deal.', 'Negócio fechado.']]},
    { t: 'Phrasal verbs', p: [
      ["Let's go over the numbers.", 'Vamos repassar os números.'],
      ['We need to figure it out.', 'Precisamos descobrir isso.'],
      ["Don't give up.", 'Não desista.'],
      ["I'll look into it.", 'Vou verificar isso.'],
      ['They called off the meeting.', 'Eles cancelaram a reunião.'],
      ['Can you fill me in?', 'Você pode me atualizar?']]},
    { t: 'Expressões nativas', p: [
      ["It's not rocket science.", 'Não é nenhum bicho de sete cabeças.'],
      ["Let's touch base tomorrow.", 'Vamos nos falar amanhã.'],
      ["We're on the same page.", 'Estamos alinhados.'],
      ["It's a win-win situation.", 'É uma situação em que todos ganham.'],
      ["I'm swamped this week.", 'Estou atolado esta semana.'],
      ["Let's keep it short.", 'Vamos ser breves.']]},
    { t: 'Apresentações', p: [
      ["Today I'm going to talk about our results.", 'Hoje vou falar sobre nossos resultados.'],
      ['As you can see on this slide.', 'Como vocês podem ver neste slide.'],
      ['Revenue grew by twenty percent.', 'A receita cresceu vinte por cento.'],
      ['Let me give you an example.', 'Deixe-me dar um exemplo.'],
      ["To sum up, we're on track.", 'Resumindo, estamos no caminho certo.'],
      ['Are there any questions?', 'Alguma pergunta?']]}
  ]}
];

// Falas da Kate. [texto, boca suja?]. Gritos vão em MAIÚSCULAS na tela e com voz alterada.
const LINES = {
  wrong: [
    ['PUTA MERDA! ISSO NÃO É INGLÊS, É CENA DE CRIME!', 1],
    ['CARALHO! O PAPAGAIO DA MINHA AVÓ FALA MELHOR QUE ISSO!', 1],
    ['PORRA! O SHAKESPEARE SE REVIROU NO TÚMULO!', 1],
    ['QUE MERDA FOI ESSA? GOOGLE TRADUTOR DE RESSACA?', 1],
    ['PUTA QUE PARIU! ATÉ O ESTAGIÁRIO PERCEBEU ESSA!', 1],
    ['CACETE! ESSA FRASE PRECISA DE UTI!', 1],
    ['JESUS AMADO! ESSA FRASE PRECISA DE AMBULÂNCIA!'],
    ['NÃO, NÃO, NÃO! PARABÉNS, VOCÊ INVENTOU UM IDIOMA NOVO!'],
    ['ERRADO! MEU GATO ERRA MENOS, E ELE É UM GATO!'],
    ['AI MEUS OUVIDOS! ISSO É INGLÊS DO JOEL SANTANA!'],
    ['ERROU! E COM CONFIANÇA, AINDA POR CIMA!']
  ],
  right: [
    ['Olha só, gramática de verdade. Quem é você e o que fez com meu aluno?'],
    ['Certo. Não deixa subir à cabeça.'],
    ['Ora, ora. Alguém estudou. Ou deu sorte.'],
    ['Nada mal. Só fiquei levemente decepcionada.'],
    ['Perfeito. Marca a data, isso não vai se repetir tanto.'],
    ['Tá bom. Foi bom. Odeio admitir.'],
    ['Ah, então você sabe inglês. Interessante.'],
    ['Liso. Quase nativo. Quase.'],
    ['Porra, essa foi boa. Quem soprou pra você?', 1],
    ['Acertou. Vou fingir que não fiquei impressionada.']
  ],
  combo: [
    ['Três seguidas? Tá bom, exibido.'],
    ['Combo! Virou palestrante do TED agora?'],
    ['Pegando fogo. Não vai cagar tudo agora.', 1]
  ],
  noheart: [
    ['ACABARAM AS VIDAS, PORRA! VAI BEBER ÁGUA E VOLTA!', 1],
    ['FIM DE JOGO! FOI UM BELO DESASTRE!']
  ],
  finish: [
    ['Lição feita. Tô quase orgulhosa. Não conta pra ninguém.'],
    ['Sobreviveu. Amanhã tem mais, não foge.'],
    ['Puta merda, você terminou mesmo.', 1]
  ],
  poke: [
    ['Ei! Tira o dedo de mim e vai estudar.'],
    ['Tá me cutucando por quê? Fala inglês!'],
    ['Eu sou uma gambá, não um botão. Mas pode continuar.'],
    ['Mais um toque e eu solto o cheiro, hein.'],
    ['Porra, que carência. Vai fazer a lição.', 1],
    ['Sim, sou linda. Agora estuda.']
  ],
  hello: [
    ['Voltou? Achei que tinha desistido.'],
    ['Bora. Hoje eu tô sem paciência.'],
    ['Escolhe uma lição. E não me envergonha.']
  ]
};
