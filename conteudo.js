/* CONTEÚDO DO SITE: links, idiomas e lições. As traduções ficam em idiomas/. */

/* Cole os links dos seus canais entre as aspas. Vazio = aparece "link em breve". */
const REDES = { youtube: "", tiktok: "", instagram: "" };

const IDIOMAS = {
  en: { nome: "Inglês", oi: "Hello", voz: "en-US", views: 10.3 },
  zh: { nome: "Chinês", oi: "你好", voz: "zh-CN", views: 2.4, rom: 1, junto: 1 },
  ko: { nome: "Coreano", oi: "안녕하세요", voz: "ko-KR", views: 2.0, rom: 1 },
  fr: { nome: "Francês", oi: "Bonjour", voz: "fr-FR", views: 1.5 },
  ja: { nome: "Japonês", oi: "こんにちは", voz: "ja-JP", views: 1.1, rom: 1, junto: 1 },
  es: { nome: "Espanhol", oi: "Hola", voz: "es-ES", views: 1.0 }
};

/* a = adulto, k = kids; 1, 2, 3 = nível. p = frases em português (as traduções ficam em idiomas/XX.json, na mesma ordem).
   q = pergunta sobre a história: a primeira resposta é a certa. */
const CURSO = {
  a1: [
    { t: "Cumprimentar", can: "cumprimentar e agradecer", p: ["Olá", "Bom dia", "Obrigado", "Por favor", "Tchau"] },
    { t: "Se apresentar", can: "dizer meu nome e de onde eu venho", p: ["Meu nome é Ana", "Eu sou do Brasil", "Qual é o seu nome?", "Prazer em conhecer você", "Sim"] },
    { t: "Pedir no café", can: "fazer um pedido e pagar a conta", p: ["Um café, por favor", "Água", "Quanto custa?", "A conta, por favor", "Está delicioso"] },
    { t: "Se virar na rua", can: "pedir ajuda na rua", p: ["Onde fica o banheiro?", "Eu não entendo", "Você fala português?", "Preciso de ajuda", "Com licença"] }
  ],
  k1: [
    { t: "Bichos", can: "falar o nome de cinco bichos", p: ["gato", "cachorro", "pássaro", "peixe", "coelho"], pic: ["🐱", "🐶", "🐦", "🐟", "🐰"] },
    { t: "Cores", can: "falar cinco cores", p: ["vermelho", "azul", "amarelo", "verde", "preto"], pic: ["#e5262b", "#1f62e0", "#ffd21f", "#1fa54a", "#17171c"] },
    { t: "Hora do lanche", can: "pedir meu lanche", p: ["maçã", "leite", "pão", "banana", "ovo"], pic: ["🍎", "🥛", "🍞", "🍌", "🥚"] },
    { t: "Em casa", can: "falar da minha família", p: ["mãe", "pai", "bebê", "amigo", "casa"], pic: ["👩", "👨", "👶", "🧑‍🤝‍🧑", "🏠"] }
  ],
  a2: [
    { t: "Minha rotina", can: "contar como é o meu dia", p: ["Eu acordo às sete.", "Eu trabalho em casa às segundas.", "Depois do almoço, eu tomo café.", "À noite, eu estudo um pouco."] },
    { t: "No restaurante", can: "resolver tudo num restaurante", p: ["Uma mesa para dois, por favor.", "O que você recomenda?", "Eu tenho alergia a amendoim.", "Posso pagar com cartão?"] },
    { t: "Em viagem", can: "resolver imprevistos de viagem", p: ["Eu perdi o trem.", "A que horas sai o próximo ônibus?", "Eu tenho uma reserva.", "Você pode me mostrar no mapa?"] },
    { t: "O que aconteceu", can: "contar o que fiz ontem", p: ["Ontem eu fui ao mercado.", "Eu vi um filme muito bom.", "Choveu o dia todo.", "Eu nunca estive lá."] }
  ],
  k2: [
    { t: "Eu e meus bichos", can: "falar dos meus bichos", p: ["Eu tenho um gato.", "O cachorro é grande.", "O pássaro é azul.", "Onde está o coelho?"], pic: ["🐱", "🐕", "🐦", "🐰"] },
    { t: "Estou com fome", can: "dizer o que quero comer", p: ["Eu quero leite.", "Eu gosto de banana.", "A maçã é vermelha.", "Estou com fome."], pic: ["🥛", "🍌", "🍎", "😋"] }
  ],
  a3: [
    { t: "O voo cancelado", can: "contar uma história com reviravolta", p: ["Eu ia viajar na sexta, mas o voo foi cancelado.", "A companhia me ofereceu um hotel e uma passagem para o dia seguinte.", "No começo fiquei irritado, mas acabei descobrindo um bairro incrível.", "Às vezes, a melhor parte da viagem é a que não foi planejada."],
      q: ["Por que a viagem atrasou?", "O voo foi cancelado", "O passaporte venceu", "O hotel estava cheio"] },
    { t: "A reunião", can: "discordar e propor ideias no trabalho", p: ["Se eu tivesse mais tempo, revisaria o relatório inteiro.", "Precisamos decidir antes do fim do prazo.", "A ideia é boa, mas custa caro demais.", "Que tal começar com um teste pequeno?"],
      q: ["Qual é a proposta no final?", "Começar com um teste pequeno", "Desistir da ideia", "Adiar o prazo"] },
    { t: "Redes sociais", can: "defender uma opinião com dois lados", p: ["Dizem que as redes sociais nos aproximam, mas não tenho tanta certeza.", "Por um lado, posso falar com amigos que moram longe.", "Por outro lado, perco horas sem perceber.", "No fim, depende de como a gente usa."],
      q: ["Qual é a opinião de quem escreveu?", "Depende de como a gente usa", "As redes só fazem mal", "Todo mundo deveria usar mais"] }
  ],
  k3: [
    { t: "O gato sumiu", can: "contar a história do gato que sumiu", p: ["Meu gato sumiu hoje de manhã.", "Eu procurei na cozinha e no jardim.", "Ele estava dormindo dentro da minha mochila.", "Agora eu sempre olho a mochila antes de sair."], pic: ["🐱", "🏡", "🎒", "🚪"],
      q: ["Onde estava o gato?", "Dentro da mochila", "No jardim", "Na cozinha"] },
    { t: "Dia de chuva", can: "contar como foi meu dia de chuva", p: ["Hoje choveu e não fomos ao parque.", "Meu pai fez um bolo de chocolate.", "Nós construímos um castelo com almofadas.", "Foi o melhor dia de chuva de todos."], pic: ["🌧️", "🎂", "🏰", "🌈"],
      q: ["O que eles construíram?", "Um castelo com almofadas", "Uma casa na árvore", "Um barco de papel"] }
  ]
};


/* endereço do site, mostrado quando o aplicativo bloqueia o microfone */
const ENDERECO = 'https://claude.ai/artifact/F2LNPdADDrkw9x5j62tj8B';

/* PLANOS, em centavos. De 1 mês (9,90) a 6 meses (29,90): cada mês a mais soma 4,00. */
const PLANOS = { primeiro: 990, porMes: 400, maximo: 6, vitalicio: 5990 };
