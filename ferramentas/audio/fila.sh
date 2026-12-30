#!/bin/bash
# fila de gravação: grava cada idioma da lista com 4 processos; usa o texto que estiver no arquivo na hora
cd /tmp/claude-0/s/102702092667/scratchpad/v
for l in "$@"; do for i in 0 1 2 3; do TH=1 e/bin/python gera4.py $l $i 4 > w7-$l-$i.txt 2>&1 & done; wait; echo "PRONTO $l"; done
