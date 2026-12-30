# Pipa: como escrever as frases em cada idioma

Fonte: `fonte.json` (133 blocos: 124 lições e 9 conversas; frases numeradas de 356 a 944). Cada bloco traz nível, título, objetivo e as frases em português.
Modelo de estilo: `/home/user/pipa/idiomas/XX.json` (as 356 frases que já existem no seu idioma, com `t`, `r`, `alt`, e as `dicas`). Leia-o antes: siga o mesmo tratamento, registro e convenções.

## Entrega: `t/XX.json` (UTF-8, JSON válido)
{"frases":[{"n":356,"t":"...","r":"...","alt":["...","..."]}, ... 589 itens], "dicas":{"a1-14":"...", ... 124 itens}, "pt":{"491":"..."}}
Escreva em partes (a1, a2, a3, Kids, conversas) com um script seu que junta tudo, para não perder trabalho.

## t: a frase no idioma
- O que um nativo diria nessa situação, não a tradução palavra por palavra. Mesmo sentido do português: é ele que aparece como resposta certa.
- Vocabulário do nível: a1 e k1 muito simples; a2 e k2 cotidiano; a3 e k3 natural, sem rebuscar.
- Quem estuda pode ser de qualquer gênero: prefira forma neutra para o "eu". Se o idioma obrigar, ponha a outra forma no `alt`.
- a1 e k1 sem ponto final (só "?" em pergunta; "!" se o português tiver). Os demais níveis com pontuação final. Sem algarismo, parênteses, aspas, barra ou travessão no `t`.
- Coerência: a mesma pessoa, objeto ou parente recebe a mesma palavra em toda a lição. Kids fala como criança fala.
- Chinês e japonês: separe TODAS as palavras com espaço (partículas também), com a pontuação grudada na palavra anterior, como no arquivo modelo. O site junta tudo na tela. Coreano usa o espaçamento normal.
- Francês: espaço antes de ? e !. Espanhol: ¿ ¡ e um espanhol que sirva em toda a América Latina e na Espanha. Inglês: americano simples, com contrações naturais.
- Dentro do mesmo nível (a1, a2, a3, k1, k2, k3, e as conversas a1c, a2c...) duas frases diferentes em português não podem ficar iguais no idioma.

## r: pronúncia (só chinês, japonês e coreano; nos outros use "")
- Um pedaço de r para cada pedaço de t separado por espaço: a quantidade tem de bater SEMPRE. Pinyin com tons (com mudança de tom de 不 e 一), romaji Hepburn com ā ī ū ē ō, romanização revisada do coreano. Minúsculas, sem ponto final; vírgula pode, "?" também. Dentro de um pedaço não pode haver espaço.

## alt: outras respostas que também estão certas
- De 0 a 5 por frase, só as realmente corretas e naturais: contração aberta, outra ordem comum, outro gênero, tratamento formal ou informal, sinônimo muito comum.
- Se a frase tem número ou hora por extenso, inclua uma versão com algarismos (ex.: "I'm 30 years old", "7:30"), porque o reconhecimento de voz escreve assim.
- Em chinês e japonês, alt sem espaços entre palavras. Nunca ponha um alt que também sirva para outra frase do mesmo nível.

## dicas: uma por lição (não há para conversas)
- Em português simples, até 210 letras. Uma coisa só, útil e verdadeira, que ajuda um brasileiro a acertar as frases daquela lição: diferença para o português, armadilha de pronúncia, uso ou costume do país. Cite a palavra do idioma. Não repita dica já existente nem a de outra lição. Kids: frase curta e divertida, sem termo de gramática. Sem travessão, sem exagero ("sempre", "nunca" só se for verdade).

## pt (opcional): quando o idioma exige um detalhe que o português geral não diz
Ex.: chinês precisa dizer "irmã mais nova". Aí `"pt":{"n":"frase em português com o detalhe"}`. Use pouco.

## Conferir
`python3 /tmp/claude-0/s/102702092667/scratchpad/m7/confere.py XX` precisa terminar com 0 erros; olhe também os avisos. Depois releia tudo uma vez como professor nativo e corrija o que soar traduzido.
Só escreva dentro de `/tmp/claude-0/s/102702092667/scratchpad/m7/t/` (não altere /home/user/pipa nem os arquivos dos outros idiomas). Não use subagentes.
