# Pipa

Site para estudar idiomas em português: inglês, espanhol, francês, japonês, coreano e chinês.
São sete meses de curso, com duas lições por dia, em três níveis, nos modos Adulto e Kids. Cada lição vira uma fita na pipa.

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
| `estilo.css`, `app.js` | visual e funcionamento do curso |
| `conteudo.js`, `curso2.js`, `curso3.js`, `curso4.js` | lições e conversas em português |
| `cursos.js` | cursos gratuitos de universidades |
| `idiomas/XX.json` | frases, pronúncia, respostas aceitas e dicas de cada idioma |
| `idiomas/XX.js` | arquivo que o site carrega, gerado por `node monta.js` |
| `audio/` | áudios em pacotes, com um índice por idioma (`XX.json`) |
| `fontes/` | letras Gabarito e Figtree |
| `ferramentas/` | textos de origem, gravação de áudio e testes |

## Mudar uma frase

1. Edite `idiomas/XX.json`.
2. Rode `node monta.js`.
3. Se o texto falado mudou, grave o áudio de novo.

A ordem das frases não pode mudar, porque o progresso dos alunos usa o número de cada uma. Frases novas entram sempre no fim.

Os programas em `ferramentas/` têm caminhos de pasta da máquina onde foram feitos. Ajuste antes de usar.

## Progresso dos alunos

Fica guardado só no navegador de cada pessoa. Não há cadastro nem servidor. Para mudar de aparelho, o aluno usa "Guardar ou trazer progresso" na trilha.

## Créditos

- Vozes sintéticas: Supertonic 3 e Kokoro (Apache 2.0).
- Palavras curtas em chinês: Chen Wang, Yue Tan, Nicolas Vion e Hugo Pierre Lopez, [Audio-CMN](https://github.com/hugolpz/audio-cmn), 2015, CC BY-SA 4.0. O silêncio foi cortado e o volume ajustado. As versões modificadas seguem a mesma licença.
- Letras Gabarito e Figtree: SIL Open Font License 1.1.
- Pesquisas citadas: autores e links na seção "Pesquisas" do site.
