// Conteúdo do curso.
// Cada unidade: t = título, i = abertura da Kate (falada), p = frases [inglês, português, explicação da Kate].
// Antes dos exercícios, o app mostra cada frase com a explicação (fase "Aprenda").
const COURSE = [
  { level: 'Básico', tag: 'A1', units: [
    { t: 'Cumprimentos', i: 'Lição um: cumprimentos. O básico do básico. Até papagaio sabe. E eu sou arara, então imagina.', p: [
      ['Hello, how are you?', 'Olá, como vai?', 'How are you é pergunta de educação, não de terapia. Responde curto.'],
      ["I'm fine, thank you.", 'Estou bem, obrigado.', "I'm é I am encurtado. Nativo sempre encurta. Fala aim, não i ãm."],
      ['My name is Roberto.', 'Meu nome é Roberto.', "Nada de my name's is. É my name is, e pronto."],
      ['Nice to meet you.', 'Prazer em conhecer você.', 'Só na primeira vez que conhece alguém. Na segunda, é nice to see you.'],
      ['Good morning.', 'Bom dia.', 'Vale até o meio-dia. Depois é good afternoon. E good night é tchau, não oi.'],
      ['See you tomorrow.', 'Até amanhã.', 'See you é o tchau casual. Tomorrow fala tu-má-rou.']]},
    { t: 'Sobre mim', i: 'Agora você vai falar de você. Seu assunto favorito, imagino.', p: [
      ['I am from Brazil.', 'Eu sou do Brasil.', 'Brazil com Z em inglês. E from é de onde você veio.'],
      ['I am forty-three years old.', 'Eu tenho quarenta e três anos.', 'Em inglês você é a idade, não tem. Nada de I have forty-three years.'],
      ['I work in technology.', 'Eu trabalho com tecnologia.', 'Work in pra área, work at pra empresa. Work at Onfly, work in technology.'],
      ['I like coffee.', 'Eu gosto de café.', 'Like não leva of. I like coffee. Simples, como você.'],
      ['I speak a little English.', 'Eu falo um pouco de inglês.', 'A little é um pouco. Sem o a, vira quase nada. E aí é verdade demais.'],
      ["I don't understand.", 'Eu não entendo.', "Don't é do not. Melhor que fazer cara de paisagem."]]},
    { t: 'Números e horas', i: 'Números e horas. Pra você parar de chegar atrasado nas reuniões.', p: [
      ['What time is it?', 'Que horas são?', 'Pergunta clássica. Não é what hours are, pelo amor de Deus.'],
      ["It's three o'clock.", 'São três horas.', "O'clock só em hora cheia. Três e meia é three thirty."],
      ['The meeting is at ten.', 'A reunião é às dez.', 'At pra horário. At ten, at noon, at midnight.'],
      ['I need five minutes.', 'Preciso de cinco minutos.', 'Minutes fala mí-nits. Esquece o u.'],
      ['How much is it?', 'Quanto custa?', 'How much pra preço e coisa que não se conta. How many pra coisa contável.'],
      ['Today is Monday.', 'Hoje é segunda-feira.', 'Dia da semana em inglês tem letra maiúscula. Monday. Respeita.']]},
    { t: 'Sobrevivência', i: 'Frases de sobrevivência. Pra quando você travar. E você vai travar.', p: [
      ['Can you repeat, please?', 'Pode repetir, por favor?', 'Salva-vidas. Usa sem vergonha. Vergonha é fingir que entendeu.'],
      ['Speak slowly, please.', 'Fale devagar, por favor.', 'Slowly com ly porque descreve como falar.'],
      ['Where is the bathroom?', 'Onde fica o banheiro?', 'Nos Estados Unidos é bathroom ou restroom. Toilet soa meio grosseiro lá.'],
      ["I'm sorry, I'm late.", 'Desculpe, estou atrasado.', 'Late é atrasado. Later é mais tarde. Não troca, que pega mal.'],
      ['Thank you very much.', 'Muito obrigado.', 'Th com a língua entre os dentes. Tank é tanque de guerra.'],
      ['Excuse me.', 'Com licença.', 'Pra pedir licença ou chamar atenção. Sorry é depois que já fez besteira.']]}
  ]},
  { level: 'Elementar', tag: 'A2', units: [
    { t: 'Rotina', i: 'Rotina. Presente simples. O tempo verbal que você vai usar o dia inteiro.', p: [
      ['I wake up at six.', 'Eu acordo às seis.', 'Wake up é acordar. Get up é sair da cama. Você faz as duas, espero.'],
      ['I usually work from home.', 'Eu geralmente trabalho de casa.', 'Usually vem antes do verbo. Fala iú-ju-a-li, engole o meio.'],
      ['I have a lot of meetings.', 'Eu tenho muitas reuniões.', 'A lot of serve pra tudo. Coringa preguiçoso. Adoro.'],
      ['I go to the gym on Mondays.', 'Eu vou à academia às segundas.', 'On pra dias da semana. Mondays no plural é toda segunda. Mentiroso.'],
      ["I'm tired today.", 'Estou cansado hoje.', 'Tired é cansado. Tiring é cansativo. Você é tired, a reunião é tiring.'],
      ['What do you do?', 'O que você faz?', 'Pergunta a profissão, não o que você está fazendo agora. Pegadinha clássica.']]},
    { t: 'Passado', i: 'Passado. Onde a maioria dos brasileiros morre. Bora morrer com estilo.', p: [
      ['I traveled last week.', 'Eu viajei semana passada.', 'Verbo regular ganha ed. E last week sem the. Nunca the last week.'],
      ['Yesterday I worked a lot.', 'Ontem eu trabalhei muito.', 'Worked soa uôrkt. O ed vira um t mudinho.'],
      ['Did you get my email?', 'Você recebeu meu e-mail?', 'Pergunta no passado usa did, e o verbo volta ao normal. Did you got não existe.'],
      ["I didn't see the message.", 'Eu não vi a mensagem.', "Didn't mais verbo normal. I didn't saw é erro de iniciante."],
      ['We had a good meeting.', 'Tivemos uma boa reunião.', 'Had é o passado de have. Irregular. Não tem lógica, é inglês.'],
      ['Where did you go?', 'Aonde você foi?', 'Go vira went só na afirmação. Na pergunta, o did já fez o serviço.']]},
    { t: 'Viagem', i: 'Viagem. Pra você não passar vexame no aeroporto. De novo.', p: [
      ['I have a reservation.', 'Eu tenho uma reserva.', 'Reservation pra hotel e restaurante. Booking também serve.'],
      ["I'd like a window seat.", 'Eu gostaria de um assento na janela.', "I'd like é o eu quero educado. I want soa criança mimada."],
      ['Is breakfast included?', 'O café da manhã está incluído?', 'Breakfast é quebrar o jejum. Viu? Às vezes tem lógica.'],
      ['My flight was cancelled.', 'Meu voo foi cancelado.', 'Flight é voo. Fight é briga. Troca e vai ter briga no balcão.'],
      ['How do I get downtown?', 'Como eu chego ao centro?', 'Downtown é o centro da cidade. Get to é chegar em algum lugar.'],
      ['Can I have the check, please?', 'A conta, por favor.', 'Check nos Estados Unidos, bill na Inglaterra. Nunca the account.']]},
    { t: 'Restaurante e compras', i: 'Restaurante e compras. A parte que você mais gosta: gastar dinheiro.', p: [
      ["I'd like a coffee, please.", 'Eu gostaria de um café, por favor.', "Ninguém fala give me. É I'd like ou can I get."],
      ['Do you have a table for two?', 'Vocês têm mesa para dois?', 'Table for two. Ou for one, se for o seu caso. Sem julgamento. Muito.'],
      ['Can I pay by card?', 'Posso pagar com cartão?', 'By card, in cash. Dinheiro vivo é in cash, não with money.'],
      ['This is too expensive.', 'Isso é caro demais.', 'Too é demais, com tom de reclamação. Very é só muito.'],
      ['What do you recommend?', 'O que você recomenda?', 'Recommend com um c e dois m. E nada de recommend me.'],
      ["I'm just looking, thanks.", 'Só estou olhando, obrigado.', 'Te salva do vendedor chato em qualquer loja do mundo.']]}
  ]},
  { level: 'Intermediário', tag: 'B1', units: [
    { t: 'Reuniões', i: 'Reuniões. Agora é trabalho de verdade. Para de tremer.', p: [
      ["Let's get started.", 'Vamos começar.', "Let's é let us. Abre a reunião com autoridade. Ou finge que tem."],
      ['Could you share your screen?', 'Você pode compartilhar sua tela?', 'Could é mais educado que can. Com cliente, sempre could.'],
      ['Let me walk you through the next steps.', 'Deixe-me explicar os próximos passos.', 'Walk through é explicar passo a passo. Frase de consultor caro.'],
      ['Does that make sense?', 'Faz sentido?', 'Does já leva o s. Então é make, não makes.'],
      ["I'll follow up by email.", 'Vou dar retorno por e-mail.', 'Follow up é dar retorno. Gringo fala isso cinco vezes por dia.'],
      ["Let's schedule a call next week.", 'Vamos marcar uma ligação semana que vem.', 'Schedule: americano fala ské-djul. Escolhe um sotaque e banca.']]},
    { t: 'Implantação com cliente', i: 'Implantação com cliente. Seu ganha-pão. Errar aqui é vergonha profissional.', p: [
      ['The rollout will take three weeks.', 'A implantação vai levar três semanas.', 'Rollout é implantar em fases. Take pra duração: it takes three weeks.'],
      ['We need to set up the travel policy.', 'Precisamos configurar a política de viagens.', 'Set up separado é verbo, configurar. Setup junto é o substantivo.'],
      ['Who is responsible for approvals?', 'Quem é responsável pelas aprovações?', 'Responsible for, com for. Nunca responsible of. O português te trai aqui.'],
      ["We'll train your team on Friday.", 'Vamos treinar sua equipe na sexta.', 'Train é treinar, training é o treinamento. E on Friday, com on.'],
      ['Is this deadline realistic?', 'Esse prazo é realista?', 'Deadline é prazo final. Pergunta perfeita pra cliente otimista demais.'],
      ["Let's go live on the first of the month.", 'Vamos entrar em produção no dia primeiro.', 'Go live é entrar em produção. Datas usam on: on the first.']]},
    { t: 'Resolvendo problemas', i: 'Resolvendo problemas. Cliente bravo, você calmo. Pelo menos na voz.', p: [
      ['I completely understand your concern.', 'Eu entendo totalmente sua preocupação.', 'Concern é preocupação. Frase mágica pra baixar a temperatura.'],
      ["We're looking into it right now.", 'Estamos verificando isso agora mesmo.', 'Look into é investigar. Right now passa urgência. Mesmo que seja mentira.'],
      ["I'll keep you posted.", 'Vou te mantendo informado.', 'Elegante, curto, profissional. Tudo que você ainda não é.'],
      ["It won't happen again.", 'Não vai acontecer de novo.', "Won't é will not. Promete só se for cumprir, né, safado."],
      ['Could you send me a screenshot?', 'Você pode me mandar um print?', 'Screenshot é print. Se falar print, o gringo vai imprimir.'],
      ['Thanks for your patience.', 'Obrigado pela paciência.', 'Melhor que sorry for the delay. Agradece em vez de se humilhar.']]},
    { t: 'Dando opinião', i: 'Dando opinião. Finalmente você vai poder discordar em inglês.', p: [
      ["In my opinion, it's a good idea.", 'Na minha opinião, é uma boa ideia.', 'In my opinion, com in. Nunca on my opinion.'],
      ["I'm not sure about that.", 'Não tenho certeza disso.', 'Jeito educado de dizer: isso é besteira.'],
      ['I agree with you.', 'Concordo com você.', 'Agree já é verbo. I am agree é a cara do brasileiro. Não seja.'],
      ["That's a fair point.", 'É um argumento válido.', 'Reconhece o argumento sem se render. Frase de negociador.'],
      ['What do you think?', 'O que você acha?', 'Think com a língua entre os dentes. Não é tink.'],
      ['It depends on the budget.', 'Depende do orçamento.', 'Depends on, com on. Nunca depends of. O português sabotando de novo.']]},
    { t: 'Ligações e videochamadas', i: 'Ligações e videochamadas. Onde o sinal cai e o seu inglês também.', p: [
      ['Can you hear me?', 'Você consegue me ouvir?', 'Primeira frase de toda call. A segunda é: you are on mute.'],
      ["You're on mute.", 'Você está no mudo.', 'A frase mais dita do século. Mute fala miút.'],
      ['Sorry, you broke up.', 'Desculpe, sua voz cortou.', 'Broke up aqui é a ligação cortar. Não é término de namoro. Contexto, amor.'],
      ['Let me call you back.', 'Deixa eu te ligar de volta.', 'Call back é retornar a ligação. Sem o back, é só ligar.'],
      ["I'll send you the invite.", 'Vou te mandar o convite.', 'Invite é o convite da reunião. Invitation é mais formal.'],
      ["Let's wrap up.", 'Vamos encerrar.', 'Wrap up é encerrar. A frase favorita de quem tem outra call em seguida.']]},
    { t: 'Small talk no trabalho', i: 'Small talk. Conversa fiada em inglês. Sim, até pra enrolar tem técnica.', p: [
      ['How was your weekend?', 'Como foi seu fim de semana?', 'Pergunta de segunda-feira. Responde mais que good, por favor.'],
      ['It was pretty relaxing.', 'Foi bem tranquilo.', 'Pretty aqui é bastante, não bonito. Pretty good, pretty tired.'],
      ['Any plans for the holidays?', 'Algum plano pros feriados?', 'Holidays é feriado ou férias. Vacation é o americano pra férias.'],
      ["I've been really busy lately.", 'Tenho andado muito ocupado ultimamente.', 'Present perfect: começou antes e continua. Lately é ultimamente.'],
      ['The weather is crazy today.', 'O tempo está maluco hoje.', 'Clima é o assunto universal de quem não tem assunto.'],
      ['We should grab lunch sometime.', 'A gente devia almoçar junto qualquer dia.', 'Grab lunch é almoçar junto. Sometime quase sempre quer dizer nunca.']]}
  ]},
  { level: 'Avançado', tag: 'B2', units: [
    { t: 'Negociação', i: 'Negociação. Aqui o inglês vira dinheiro. Ou prejuízo.', p: [
      ["We're willing to offer a discount.", 'Estamos dispostos a oferecer um desconto.', 'Willing to é estar disposto. Soa generoso sem parecer desesperado.'],
      ["That's the best we can do.", 'É o melhor que podemos fazer.', 'Frase de fechamento. Fala firme. Se tremer a voz, perdeu.'],
      ["Let's meet halfway.", 'Vamos chegar a um meio-termo.', 'Meet halfway é cada um ceder um pouco. Você cede menos, claro.'],
      ['Can we revisit the terms?', 'Podemos rever os termos?', 'Revisit é rever. Mais elegante que can we change.'],
      ["I'll need to run it by my manager.", 'Vou precisar passar isso pelo meu gestor.', 'Run it by é pedir aprovação. A desculpa universal pra ganhar tempo.'],
      ['We have a deal.', 'Negócio fechado.', 'Aperta a mão e sorri. Mesmo que tenha perdido.']]},
    { t: 'Phrasal verbs', i: 'Phrasal verbs. O terror dos brasileiros. Verbo mais preposição muda tudo.', p: [
      ["Let's go over the numbers.", 'Vamos repassar os números.', 'Go over é revisar. Não é passar por cima. Mas às vezes é.'],
      ['We need to figure it out.', 'Precisamos descobrir isso.', 'Figure out é descobrir, entender. O out vai no fim.'],
      ["Don't give up.", 'Não desista.', 'Give up é desistir. Você não vai, né? Eu não deixo.'],
      ["I'll look into it.", 'Vou verificar isso.', 'Look into investiga, look at olha, look for procura. Bem-vindo ao inferno.'],
      ['They called off the meeting.', 'Eles cancelaram a reunião.', 'Call off é cancelar. Cancel também serve, mas call off soa nativo.'],
      ['Can you fill me in?', 'Você pode me atualizar?', 'Fill in é colocar alguém a par. Pra quando você chega atrasado. De novo.']]},
    { t: 'Expressões nativas', i: 'Expressões nativas. Pra parar de falar inglês de livro didático.', p: [
      ["It's not rocket science.", 'Não é nenhum bicho de sete cabeças.', 'Não é ciência de foguete. O nosso bicho de sete cabeças.'],
      ["Let's touch base tomorrow.", 'Vamos nos falar amanhã.', 'Touch base é se falar rapidinho. Jargão corporativo puro.'],
      ["We're on the same page.", 'Estamos alinhados.', 'Estar na mesma página é estar alinhado. Gestor adora.'],
      ["It's a win-win situation.", 'É uma situação em que todos ganham.', 'Fala isso e o cliente acha que fez bom negócio.'],
      ["I'm swamped this week.", 'Estou atolado esta semana.', 'Swamped é atolado de trabalho. Desculpa perfeita pra fugir de reunião.'],
      ["Let's keep it short.", 'Vamos ser breves.', 'Vamos ser breves. Coisa que você não sabe fazer.']]},
    { t: 'Apresentações', i: 'Apresentações. Você no palco, todo mundo olhando. Respira.', p: [
      ["Today I'm going to talk about our results.", 'Hoje vou falar sobre nossos resultados.', 'Going to pra plano. Abre dizendo o que vem.'],
      ['As you can see on this slide.', 'Como vocês podem ver neste slide.', 'On this slide, com on. Aponta e fala com confiança.'],
      ['Revenue grew by twenty percent.', 'A receita cresceu vinte por cento.', 'Grew é o passado de grow. By diz quanto cresceu.'],
      ['Let me give you an example.', 'Deixe-me dar um exemplo.', 'A ponte entre a teoria e o mundo real. Use muito.'],
      ["To sum up, we're on track.", 'Resumindo, estamos no caminho certo.', 'To sum up é resumindo. On track é no caminho certo.'],
      ['Are there any questions?', 'Alguma pergunta?', 'Any em pergunta. E reza pra ninguém perguntar nada difícil.']]},
    { t: 'Feedback e conversas difíceis', i: 'Feedback e conversas difíceis. Ser sincero sem ser demitido.', p: [
      ["I'd like to share some feedback.", 'Eu gostaria de compartilhar um feedback.', 'Abre a conversa sem assustar. Share soa colaborativo.'],
      ["I see where you're coming from.", 'Entendo seu ponto de vista.', 'Mostra empatia antes de discordar. Truque de gente esperta.'],
      ['I have to push back on that.', 'Preciso discordar disso.', 'Push back é discordar, resistir. Educado, mas firme.'],
      ["Let's not point fingers.", 'Não vamos procurar culpados.', 'Ótima frase quando a culpa é sua.'],
      ["That's not quite what I meant.", 'Não foi bem isso que eu quis dizer.', 'Quite suaviza. Sem ele, soa como briga.'],
      ['I appreciate your honesty.', 'Agradeço sua sinceridade.', 'Agradece mesmo quando dói. Principalmente quando dói.']]},
    { t: 'Hipóteses e condicionais', i: 'Condicionais. If, would, could. Pra falar do que podia ter sido, e não foi.', p: [
      ['If I were you, I would accept it.', 'Se eu fosse você, eu aceitaria.', 'If I were, não if I was. Gramática chique. Decora.'],
      ['If we had more time, we could do it.', 'Se tivéssemos mais tempo, poderíamos fazer.', 'Had aqui é hipótese, não passado. É imaginação.'],
      ['I wish I had known earlier.', 'Queria ter sabido antes.', 'Arrependimento: I wish I had known. Usa quando o cliente esconde informação.'],
      ['Had I known, I would have called.', 'Se eu soubesse, teria ligado.', 'Inversão: had I known. Soa muito culto. Usa pra se exibir.'],
      ['What would you do in my position?', 'O que você faria no meu lugar?', 'Would pra hipótese. Ótima pra pedir conselho e jogar a bomba pro outro.'],
      ["Unless we act now, we'll lose the client.", 'A menos que a gente aja agora, vamos perder o cliente.', 'Unless é a menos que. O not já vem embutido.']]}
  ]}
];

// Falas da Kate, a arara. [texto, boca suja?]. Gritos em MAIÚSCULAS (tela) com voz alterada.
const LINES = {
  wrong: [
    ['PUTA MERDA! EU SOU UMA ARARA E FALO INGLÊS MELHOR QUE VOCÊ!', 1],
    ['CARALHO! EU TE EXPLIQUEI ISSO AGORINHA!', 1],
    ['PORRA, SÉRIO? VOU PEDIR DEMISSÃO DE SER SUA PROFESSORA!', 1],
    ['QUE MERDA FOI ESSA? GOOGLE TRADUTOR BÊBADO NO CARNAVAL?', 1],
    ['PUTA QUE PARIU! ATÉ O MEU POLEIRO ACERTARIA ESSA!', 1],
    ['CACETE! EU MEREÇO UM AUMENTO!', 1],
    ['AI, QUE VERGONHA ALHEIA! TÔ ATÉ VERMELHA. AH, NÃO. EU JÁ SOU VERMELHA.'],
    ['ERROU! E ERROU COM CONFIANÇA. EU GOSTO DE GENTE DECIDIDA, MAS NÃO ASSIM!'],
    ['NÃO, NÃO, NÃO! VOCÊ INVENTOU UM IDIOMA NOVO E NINGUÉM FOI CONVIDADO!'],
    ['ERROU FEIO! MAS RELAXA. BELEZA NÃO É TUDO. INTELIGÊNCIA, PELO VISTO, TAMBÉM NÃO.'],
    ['SOCORRO! CHAMA O SHAKESPEARE QUE ELE TÁ PASSANDO MAL!'],
    ['ERRADO, MEU BEM! TÁ ME TESTANDO OU É TALENTO NATURAL?']
  ],
  right: [
    ['Acertou. Óbvio. Eu sou uma ótima professora.'],
    ['Hmm, olha só. Tô até ficando interessada.'],
    ['Certo. Mas não se acha, que quem se acha aqui sou eu.'],
    ['Acertou. Deve ter sido sorte, mas eu levo o crédito.'],
    ['Ai, que pronúncia gostosa. Continua assim que eu gosto.'],
    ['Perfeito. Viu o que acontece quando você presta atenção em mim?'],
    ['Muito bem. Quase tão bom quanto eu. Quase.'],
    ['Acertou! Vou postar no meu Instagram: meu aluno não é uma tragédia.'],
    ['Isso! Tô orgulhosa. E eu não me orgulho de ninguém.'],
    ['Porra, mandou bem. Quem te ensinou? Ah, é. Eu.', 1],
    ['Certo. Agora fala de novo, devagarinho, só pra mim.'],
    ['Acertou. Não fica convencido. O mérito é todo meu.']
  ],
  combo: [
    ['Três seguidas! Tá querendo me impressionar? Tá conseguindo.'],
    ['Combo! Desse jeito eu vou ter que te chamar pra jantar.'],
    ['Pegando fogo! Não vai fazer merda agora, hein.', 1],
    ['Sequência perfeita. Você anda estudando escondido de mim, safado?']
  ],
  noheart: [
    ['ACABARAM AS VIDAS, PORRA! VAI TOMAR UM CAFÉ E VOLTA COM CÉREBRO!', 1],
    ['GAME OVER! FOI LINDO. LINDO DE TRÁGICO.'],
    ['SEM VIDAS! EU AVISEI. EU SEMPRE AVISO. NINGUÉM ME ESCUTA.']
  ],
  finish: [
    ['Lição feita. Pode me agradecer. Em inglês, de preferência.'],
    ['Acabou. Você sobreviveu. Eu sou mesmo incrível.'],
    ['Puta merda, você terminou. Vou contar pras outras araras.', 1],
    ['Fim da lição. Amanhã eu te quero aqui de novo. Não me faz esperar.']
  ],
  learnStart: [
    ['Pronto, ensinei. Agora vamos ver se entrou alguma coisa nessa cabeça.'],
    ['A aula acabou. Agora é prova. Sem cola, safado.'],
    ['Chega de moleza. Hora de mostrar serviço.']
  ],
  poke: [
    ['Ei! Tira a mão, que eu cobro por hora.'],
    ['Tá me cutucando por quê? Carência se trata no psicólogo.'],
    ['Hmm, ousado. Mas primeiro termina a lição.'],
    ['Eu sou uma arara de luxo, não um botão de elevador.'],
    ['Cutuca de novo e eu te bloqueio.'],
    ['Sim, eu sou linda. Pode admirar. De longe.'],
    ['Porra, que mão boba! Vai estudar.', 1],
    ['Gostou das minhas penas? Custaram caro.']
  ],
  cafune: [
    ['Ai, cafuné. Continua. Mas não conta pra ninguém.'],
    ['Hmm, assim você me desconcentra.'],
    ['Tá bom, tá bom, pode parar. Ou não.']
  ],
  drag: [
    ['Me solta! Eu não sou bicho de pelúcia!'],
    ['Ei! Respeita a diva!']
  ],
  dance: [
    ['Olha o rebolado! Sou fluente até no samba.'],
    ['Dança da vitória! Mesmo sem vitória nenhuma.']
  ],
  idle: [
    ['Oi? Dormiu? Eu tô aqui perdendo meu tempo precioso.'],
    ['Vai ficar aí me olhando? Eu sei que sou bonita, mas estuda.']
  ],
  hello: [
    ['Ah, voltou. Sabia que não ia resistir a mim.'],
    ['Chegou a professora mais linda do app. A única, mas ainda assim.'],
    ['Bora estudar? Eu tô de bom humor. Aproveita, que dura pouco.']
  ],
  quit: [
    ['Fugindo? Clássico. Volta quando crescer.'],
    ['Já vai? Tava começando a gostar de você.']
  ]
};
