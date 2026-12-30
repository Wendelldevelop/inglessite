# Pipa

Site para estudar idiomas em português: inglês, espanhol, francês, japonês, coreano e chinês.
São sete meses de curso, com duas lições por dia, em três níveis, nos modos Adulto e Kids. Cada lição vira uma fita na pipa.

O curso tem quatro abas:

- **Hoje**: a próxima lição, já escolhida, e as lições do mês.
- **Treinar**: ouvir, falar, ler ou escrever, conversas, aulas de fala, letras e sons.
- **Frases**: o caderno com tudo que a pessoa aprendeu. Dá para procurar e ouvir uma ou todas.
- **Progresso**: dias de estudo, selos dos meses e o que a pessoa já consegue falar.

## Abrir no computador

O site precisa de um servidor simples. Se abrir o `index.html` com dois cliques, o áudio não toca.

```
git clone https://github.com/Wendelldevelop/inglessite.git
cd inglessite
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no Chrome. Com Node instalado, `npx serve` também funciona.
O microfone funciona em `localhost` ou em um endereço com `https`.

## Colocar no ar

Não há nada para compilar. Qualquer hospedagem de arquivos serve (GitHub Pages, Vercel, Netlify): aponte para a pasta principal.
Quando o site tiver endereço próprio, troque o valor de `ENDERECO` em `conteudo.js`. É o link usado para compartilhar.

## Pastas

| Onde | O que tem |
|---|---|
| `index.html`, `casa.css`, `aula.js`, `img/` | página inicial e a lição que roda na abertura |
| `curso.css` | visual do curso por dentro |
| `estilo.css` | cores, letras e botões usados no site todo |
| `fonte/motor.js` | conteúdo, memória, som, microfone, correção e criação dos exercícios |
| `fonte/casa.js` | funcionamento da página inicial |
| `fonte/telas.js` | as telas do curso |
| `fonte/navega.js` | o que acontece em cada toque e a troca de tela |
| `app.js` | os quatro arquivos de `fonte/` juntos, gerado por `node monta.js` |
| `conteudo.js`, `curso2.js`, `curso3.js`, `curso4.js` | lições e conversas em português |
| `cursos.js` | cursos gratuitos de universidades |
| `idiomas/XX.json` | frases, pronúncia, respostas aceitas e dicas de cada idioma |
| `idiomas/XX.js` | arquivo que o site carrega, gerado por `node monta.js` |
| `audio/` | áudios em pacotes, com um índice por idioma (`XX.json`) |
| `fontes/` | letras Gabarito e Figtree |
| `ferramentas/` | textos de origem, gravação de áudio e testes |

## Mudar o funcionamento

Edite os arquivos de `fonte/` e rode `node monta.js`. Não edite `app.js` nem `idiomas/XX.js`: eles são refeitos toda vez.

## Mudar uma frase

1. Edite `idiomas/XX.json`.
2. Rode `node monta.js`.
3. Se o texto falado mudou, grave o áudio de novo. Dê um nome novo ao pacote (`audio/XX-nome.mp3`), para nenhum navegador tocar o antigo.

A ordem das frases não pode mudar, porque o progresso dos alunos usa o número de cada uma. Frases novas entram sempre no fim.

## Testes

Ficam em `ferramentas/testes/` e usam o Playwright. Rode a partir da pasta principal, por exemplo:

```
node ferramentas/testes/rm.js en . a1     # um robô faz todas as lições do nível 1 adulto de inglês
node ferramentas/testes/sim7.js a         # simula 210 dias de estudo
node ferramentas/testes/cb.js en es       # confere se toda frase tem áudio
node ferramentas/testes/contraste.js      # mede o contraste dos textos, no claro e no escuro
```

Os programas em `ferramentas/audio/` e `ferramentas/conteudo/` têm caminhos de pasta da máquina onde foram feitos. Ajuste antes de usar.

## Progresso dos alunos

Fica guardado só no navegador de cada pessoa. Não há cadastro nem servidor. Para mudar de aparelho, o aluno usa "Guardar ou trazer progresso" na aba Progresso.

## Créditos

- Vozes sintéticas: Supertonic 3 e Kokoro (Apache 2.0).
- Palavras curtas em chinês: Chen Wang, Yue Tan, Nicolas Vion e Hugo Pierre Lopez, [Audio-CMN](https://github.com/hugolpz/audio-cmn), 2015, CC BY-SA 4.0. O silêncio foi cortado e o volume ajustado. As versões modificadas seguem a mesma licença.
- Letras Gabarito e Figtree: SIL Open Font License 1.1.
- Pesquisas citadas: autores e links na seção "Pesquisas" do site.
