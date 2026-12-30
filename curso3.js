/* QUARTA LEVA. Vem depois de CONVERSAS2 na numeração. Só acrescente no fim. */
const MAIS3 = {
  a1: [
    { t: "Comer fora", can: "pedir comida simples", p: ["frango", "arroz", "Estou com fome", "Sem açúcar, por favor", "O cardápio, por favor"] },
    { t: "Achar o caminho", can: "entender um caminho", p: ["à direita", "à esquerda", "em frente", "É longe?", "Pare aqui, por favor"] },
    { t: "Dias da semana", can: "dizer o dia da semana", p: ["segunda-feira", "sexta-feira", "sábado", "domingo", "Que dia é hoje?"] },
    { t: "No quarto do hotel", can: "resolver o básico num hotel", p: ["a chave", "o quarto", "Tem Wi-Fi?", "Uma noite, por favor", "O chuveiro não funciona"] }
  ],
  k1: [
    { t: "Na fazenda", can: "falar os bichos da fazenda", p: ["vaca", "cavalo", "porco", "galinha", "pato"], pic: ["🐮", "🐴", "🐷", "🐔", "🦆"] },
    { t: "Roupas", can: "falar o nome das roupas", p: ["camisa", "calça", "sapato", "chapéu", "meia"], pic: ["👕", "👖", "👟", "🎩", "🧦"] }
  ],
  a2: [
    { t: "No aeroporto", can: "resolver problemas no aeroporto", p: ["Onde eu despacho a mala?", "Meu voo está atrasado.", "Eu perdi meu passaporte.", "Este assento está ocupado?"] },
    { t: "Em casa", can: "falar da minha casa", p: ["Eu moro num apartamento pequeno.", "Meu vizinho faz muito barulho.", "Preciso lavar a louça.", "A luz acabou ontem à noite."] },
    { t: "O tempo lá fora", can: "falar do tempo", p: ["Está muito frio hoje.", "Acho que vai chover.", "Não esqueça o guarda-chuva.", "Eu prefiro o verão."] },
    { t: "Ao telefone", can: "falar ao telefone", p: ["Posso falar com a Maria?", "Ela não está no momento.", "Você pode falar mais devagar?", "A ligação está ruim."] },
    { t: "Na cozinha", can: "seguir uma receita", p: ["Corte a cebola em pedaços pequenos.", "Falta um pouco de sal.", "Deixe cozinhar por dez minutos.", "O jantar está pronto."] },
    { t: "Falar de alguém", can: "descrever uma pessoa", p: ["Ela é mais velha do que eu.", "Ele tem cabelo curto.", "Eles se conheceram na faculdade.", "Somos amigos há muito tempo."] }
  ],
  k2: [
    { t: "No parque", can: "falar do que vejo no parque", p: ["O sol está quente.", "Eu corro muito rápido.", "Olha, uma borboleta!", "Eu quero um sorvete."], pic: ["☀️", "🏃", "🦋", "🍦"] },
    { t: "Hora de dormir", can: "falar da hora de dormir", p: ["Estou com sono.", "Eu escovo os dentes.", "Você lê uma história para mim?", "Boa noite, mamãe."], pic: ["😴", "🪥", "📖", "🌙"] }
  ],
  a3: [
    { t: "Trabalhar de casa", can: "contar uma mudança na rotina", p: ["Trabalhar de casa me dá liberdade, mas também me isola.", "No começo, eu respondia mensagens até tarde da noite.", "Depois, passei a desligar o computador às seis.", "Desde então, durmo melhor e trabalho melhor."],
      q: ["O que ajudou a pessoa?", "Desligar o computador às seis", "Voltar para o escritório", "Trabalhar até mais tarde"] },
    { t: "O presente repetido", can: "contar um engano com bom humor", p: ["Comprei um livro para o aniversário da minha irmã.", "Quando ela abriu, percebi que já tinha dado o mesmo livro no ano passado.", "Ela riu e disse que agora podíamos ler juntos.", "Foi assim que começou o nosso clube de leitura."],
      q: ["Qual foi o engano?", "Dar o mesmo livro de novo", "Esquecer o aniversário", "Perder o livro"] }
  ],
  k3: [
    { t: "O barulho na noite", can: "contar a história do barulho na noite", p: ["À noite, ouvi um barulho estranho.", "Peguei a lanterna e andei bem devagar.", "Era só o cachorro comendo biscoitos.", "Nós rimos e voltamos para a cama."], pic: ["🌙", "🔦", "🍪", "🛏️"],
      q: ["Quem fazia o barulho?", "O cachorro", "O vento", "O irmão"] },
    { t: "A pipa na árvore", can: "contar a história da pipa na árvore", p: ["Minha pipa ficou presa numa árvore.", "Eu puxei a linha, mas ela não desceu.", "Um vizinho trouxe uma escada.", "Agora eu brinco longe das árvores."], pic: ["🪁", "🧵", "🪜", "🌳"],
      q: ["Quem ajudou?", "Um vizinho", "A professora", "O cachorro"] }
  ]
};
const CONVERSAS3 = [
  { k: "a1", t: "Comprando uma passagem", quem: "Atendente", l: ["Olá! Para onde você vai?", "Para o centro, por favor.", "Só ida ou ida e volta?", "Ida e volta, por favor.", "O ônibus sai às nove.", "Muito obrigado!"] },
  { k: "a2", t: "Na farmácia", quem: "Farmacêutico", l: ["Boa tarde, como posso ajudar?", "Estou com tosse há três dias.", "Você está com febre?", "Não, só dor de garganta.", "Tome este xarope duas vezes por dia.", "Obrigado. Quanto custa?"] },
  { k: "a3", t: "Devolvendo uma compra", quem: "Vendedora", l: ["Qual é o problema com o aparelho?", "Ele para de funcionar depois de alguns minutos.", "Você ainda tem a nota fiscal?", "Tenho, comprei na semana passada.", "Posso trocar por um novo ou devolver o dinheiro.", "Prefiro trocar, se tiver outro igual."] }
];
/* Quando a tradução precisa de um detalhe que o português geral não diz. */
PT_LOCAL.ja[293] = "Este assento está livre?";
for (const c of ["ja", "ko", "zh"]) PT_LOCAL[c][326] = c === "zh" ? "Dei um livro de aniversário para a minha irmã mais nova." : "Comprei um livro para o aniversário da minha irmã mais nova.";
