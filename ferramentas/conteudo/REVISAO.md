# Revisão das frases novas (faça como professor nativo que nunca viu o texto)

Leia `TRADUCAO.md` (regras) e `fonte.json` (português, contexto, nível) na mesma pasta. O arquivo a revisar é `t/XX.json`: corrija direto nele.

Para cada uma das 589 frases, compare com o português e pergunte: um nativo diria isto nesta situação? O sentido é o mesmo? Está no nível? A gramática, a ortografia e a pronúncia (`r`) estão certas? A lição inteira é coerente (mesma pessoa, objeto, tempo verbal)? As perguntas de compreensão (`q`) das lições de história, que estão em `/home/user/pipa/curso4.js`, continuam respondíveis pelo texto traduzido?
Depois os `alt`: cada um está mesmo certo, natural e com o mesmo sentido? Tire os errados; acrescente respostas muito comuns que faltem (no máximo 5 por frase). O aluno responde a partir do português: se duas respostas muito diferentes forem igualmente naturais, as duas têm de ser aceitas.
Depois as 124 `dicas`: cada afirmação é verdadeira? Serve para aquela lição? É clara para um brasileiro leigo? Corrija ou reescreva (até 210 letras, sem travessão).

Não mude por gosto: só o que está errado, estranho, ambíguo ou fora do nível. Ao fim, `python3 confere.py XX` com 0 erros. Só escreva em `t/XX.json`. Não use subagentes.
Relatório final curto: quantas mudanças em frases, `r`, `alt` e dicas; os erros mais sérios que você corrigiu (até 8, antes e depois); o que ficou em dúvida.
