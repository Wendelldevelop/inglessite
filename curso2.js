/* LIÇÕES EXTRAS E CONVERSAS. Só acrescente no fim de cada lista: o progresso salvo depende da ordem. */
const MAIS = {
  a1: [
    { t: "Números", can: "contar até cinco", p: ["um", "dois", "três", "quatro", "cinco"] },
    { t: "Números de 6 a 10", can: "dizer números e telefones", p: ["seis", "sete", "oito", "nove", "dez"] },
    { t: "Família e amigos", can: "apresentar minha família", p: ["Esta é a minha mãe", "Este é o meu irmão", "Eu tenho dois filhos", "Ela é minha amiga", "Eu sou casado"] },
    { t: "Quando?", can: "marcar um encontro", p: ["hoje", "amanhã", "ontem", "agora", "Que horas são?"] },
    { t: "Do que eu gosto", can: "dizer do que gosto", p: ["Eu gosto de música", "Eu não gosto de café", "Eu quero comer", "Eu quero dormir", "E você?"] },
    { t: "Como estou", can: "dizer como estou me sentindo", p: ["Tudo bem?", "Estou bem", "Estou cansado", "Estou feliz", "Estou doente"] }
  ],
  k1: [
    { t: "Contar até cinco", can: "contar até cinco", p: ["um", "dois", "três", "quatro", "cinco"], pic: ["1", "2", "3", "4", "5"] },
    { t: "Meu corpo", can: "falar partes do corpo", p: ["olho", "mão", "pé", "boca", "orelha"], pic: ["👁️", "✋", "🦶", "👄", "👂"] },
    { t: "Lá fora", can: "falar do que vejo lá fora", p: ["sol", "lua", "chuva", "flor", "árvore"], pic: ["☀️", "🌙", "🌧️", "🌸", "🌳"] },
    { t: "Brincar", can: "falar dos meus brinquedos", p: ["bola", "livro", "carro", "bicicleta", "jogo"], pic: ["⚽", "📖", "🚗", "🚲", "🎲"] }
  ],
  a2: [
    { t: "Compras", can: "comprar roupa e trocar", p: ["Estou procurando uma camisa azul.", "Posso experimentar?", "Está grande demais para mim.", "Vou levar este."] },
    { t: "No médico", can: "explicar o que estou sentindo", p: ["Estou com dor de cabeça.", "Começou há dois dias.", "Preciso tomar algum remédio?", "Já me sinto melhor."] },
    { t: "Planos", can: "combinar planos com alguém", p: ["O que você vai fazer no sábado?", "Vamos ao cinema?", "Hoje eu não posso, mas amanhã eu posso.", "Eu vou te ligar mais tarde."] },
    { t: "Meu trabalho", can: "falar do meu trabalho", p: ["Eu trabalho com vendas.", "Tenho uma reunião às dez.", "Você pode me mandar um e-mail?", "Estou aprendendo muito."] }
  ],
  k2: [
    { t: "Na escola", can: "falar da minha escola", p: ["Eu gosto da minha escola.", "Minha professora é legal.", "Este é o meu livro.", "Posso ir ao banheiro?"], pic: ["🏫", "👩\u200d🏫", "📖", "🚽"] },
    { t: "Hora de brincar", can: "chamar um amigo para brincar", p: ["Vamos brincar!", "É a minha vez.", "Eu sei nadar.", "Você quer jogar bola?"], pic: ["🤸", "🙋", "🏊", "⚽"] },
    { t: "Minha família", can: "apresentar minha família", p: ["Esta é a minha mãe.", "Meu pai é alto.", "Eu amo a minha família.", "O bebê está dormindo."], pic: ["👩", "👨", "❤️", "👶"] }
  ],
  a3: [
    { t: "Mudança de cidade", can: "falar de uma grande mudança", p: ["Faz seis meses que me mudei para cá.", "No início, eu sentia falta dos meus amigos o tempo todo.", "Aos poucos, fui me acostumando com o ritmo da cidade.", "Hoje, não me imagino morando em outro lugar."],
      q: ["Como a pessoa se sente hoje?", "Feliz na nova cidade", "Com vontade de voltar", "Sem amigos"] },
    { t: "Um mal-entendido", can: "esclarecer um mal-entendido", p: ["Acho que você entendeu mal o que eu disse.", "Eu não quis criticar o seu trabalho.", "O que eu quis dizer é que precisamos de mais tempo.", "Obrigado por me avisar, eu deveria ter sido mais claro."],
      q: ["O que a pessoa queria dizer?", "Que precisam de mais tempo", "Que o trabalho estava ruim", "Que ia sair da equipe"] },
    { t: "Hábitos que ficam", can: "dar um conselho", p: ["Se você quer criar um hábito, comece pequeno.", "Eu costumava estudar duas horas e desistia em uma semana.", "Agora estudo dez minutos por dia, mesmo quando estou cansado.", "O importante não é a quantidade, e sim não parar."],
      q: ["Qual é o conselho?", "Estudar pouco, mas sempre", "Estudar duas horas por dia", "Descansar por uma semana"] }
  ],
  k3: [
    { t: "O dente mole", can: "contar a história do dente mole", p: ["Meu dente estava mole há uma semana.", "Ontem eu mordi uma maçã e ele caiu.", "Primeiro eu fiquei com medo, depois eu ri.", "Coloquei o dente debaixo do travesseiro."], pic: ["🦷", "🍎", "😄", "🛏️"],
      q: ["Como o dente caiu?", "Mordendo uma maçã", "Escovando os dentes", "Jogando bola"] },
    { t: "A semente", can: "contar como uma planta cresce", p: ["Na escola, cada um plantou uma semente.", "Eu coloquei água todos os dias.", "Depois de duas semanas, apareceu uma folha verde.", "Quando ela crescer, vai dar tomates."], pic: ["🌰", "💧", "🌱", "🍅"],
      q: ["O que vai nascer da planta?", "Tomates", "Maçãs", "Flores azuis"] }
  ]
};
/* Conversas: linhas alternadas, começando pela outra pessoa (o); v = você. */
const CONVERSAS = [
  { k: "a1", t: "No balcão do café", quem: "Atendente", l: ["Bom dia! O que você deseja?", "Bom dia! Um café, por favor.", "Mais alguma coisa?", "Sim, uma água também.", "São cinco no total.", "Aqui está, obrigado."] },
  { k: "a1", t: "Fazendo um amigo", quem: "Alex", l: ["Oi! Qual é o seu nome?", "Meu nome é Sam. E o seu?", "Eu sou o Alex. De onde você é?", "Eu sou do Brasil.", "Que legal! Você gosta daqui?", "Sim, gosto muito!"] },
  { k: "a2", t: "Chegando no hotel", quem: "Recepção", l: ["Boa noite, você tem reserva?", "Sim, está no nome de Silva.", "Quantas noites você vai ficar?", "Três noites. O café da manhã está incluído?", "Sim, das sete às dez.", "Perfeito. Qual é a senha do Wi-Fi?"] },
  { k: "a2", t: "Combinando de sair", quem: "Júlia", l: ["Oi! Você está livre amanhã à noite?", "Estou, sim. O que você quer fazer?", "Vamos jantar naquele restaurante novo?", "Boa ideia! A que horas?", "Às oito está bom?", "Está ótimo, a gente se vê lá."] },
  { k: "a3", t: "Entrevista de emprego", quem: "Entrevistadora", l: ["Por que você se interessou por esta vaga?", "Porque quero crescer numa área em que já tenho experiência.", "Conte um problema difícil que você resolveu.", "Uma vez perdemos um cliente, e eu consegui trazê-lo de volta.", "Como você lida com a pressão?", "Eu defino prioridades e peço ajuda quando preciso."] },
  { k: "k1", t: "Oi, amigo!", quem: "Léo", l: ["Oi! Eu sou o Léo.", "Oi! Eu sou a Bia.", "Você gosta de gatos?", "Sim, eu gosto de gatos!", "Vamos brincar?", "Vamos!"] },
  { k: "k2", t: "Na hora do lanche", quem: "Vovó", l: ["Você está com fome?", "Sim, estou com muita fome!", "Você quer pão ou banana?", "Eu quero uma banana, por favor.", "Aqui está!", "Obrigada, vovó!"] },
  { k: "k3", t: "O brinquedo perdido", quem: "Papai", l: ["Por que você está triste?", "Porque não acho o meu urso.", "Onde você viu o urso pela última vez?", "Acho que ele estava no carro.", "Olha, ele estava debaixo do banco!", "Você achou! Obrigado, papai!"] }
];
/* Quando a tradução precisa de um detalhe que o português geral não diz. */
const PT_LOCAL = {
  en: { 186: "São cinco dólares no total." }, fr: { 186: "São cinco euros no total." }, zh: { 95: "Este é o meu irmão mais velho", 186: "São cinco yuans no total." },
  ko: { 95: "Este é o meu irmão mais novo", 186: "São cinco mil wons no total." }, ja: { 95: "Este é o meu irmão mais novo", 186: "São cinco dólares no total." }
};
/* TERCEIRA LEVA. Vem depois das conversas na numeração; por isso fica separada. Só acrescente no fim. */
const MAIS2 = {
  a3: [
    { t: "Falar em público", can: "abrir uma apresentação", p: ["Obrigado a todos por estarem aqui hoje.", "Vou falar de três pontos e, no final, respondo às perguntas.", "Antes de começar, quero contar uma história curta.", "Se vocês lembrarem de uma coisa só, que seja esta."],
      q: ["Quando a pessoa vai responder às perguntas?", "No final", "Antes da história", "Por e-mail"] },
    { t: "Convencer alguém", can: "convencer alguém com respeito", p: ["Entendo a sua dúvida, eu também pensava assim.", "Os números mostram que a mudança economiza tempo.", "Se não funcionar, podemos voltar atrás.", "O que falta para você aceitar?"],
      q: ["O que os números mostram?", "Que a mudança economiza tempo", "Que a mudança é cara", "Que ninguém quer mudar"] },
    { t: "E-mail profissional", can: "escrever um e-mail de trabalho", p: ["Escrevo para confirmar a nossa reunião de quinta-feira.", "Envio em anexo o documento que você pediu.", "Você poderia me responder até sexta?", "Fico à disposição para qualquer dúvida."],
      q: ["Quando é a reunião?", "Na quinta-feira", "Na sexta-feira", "Ainda não tem data"] },
    { t: "Negociar", can: "negociar um preço", p: ["O preço está um pouco acima do que eu esperava.", "Se eu comprar dois, você me dá um desconto?", "Prefiro pensar com calma antes de assinar.", "Acho que chegamos a um acordo justo para nós dois."],
      q: ["Como a pessoa tenta baixar o preço?", "Comprando dois", "Pagando adiantado", "Indo a outra loja"] },
    { t: "Explicar com clareza", can: "explicar uma ideia com um exemplo", p: ["Imagine que a memória é como uma trilha na floresta.", "Quanto mais você passa por ela, mais fácil fica o caminho.", "Em outras palavras, repetir fortalece o que você aprendeu.", "Por isso, revisar um pouco por dia funciona melhor."],
      q: ["O que a trilha representa?", "A memória", "Uma viagem", "Um exercício físico"] },
    { t: "Reclamar com educação", can: "resolver um problema com uma loja", p: ["O produto que recebi não é o que eu pedi.", "Já entrei em contato duas vezes, mas ninguém respondeu.", "Gostaria de trocar o produto ou receber o dinheiro de volta.", "Agradeço se puder resolver isso ainda hoje."],
      q: ["Qual é o problema?", "Veio o produto errado", "O produto quebrou", "O produto não chegou"] }
  ]
};
const CONVERSAS2 = [
  { k: "a3", t: "Depois da apresentação", quem: "Colega", l: ["Sua apresentação foi muito clara.", "Obrigado! No começo bateu um nervosismo.", "Nem deu para perceber. Como você se preparou?", "Treinei em voz alta várias vezes.", "Você me ajuda com a minha?", "Claro, vamos treinar juntos amanhã."] }
];
