<p align="center"><img src="assets/demo.gif" alt="ARA 1181 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1181 logo" width="120"></p>

# ARA 1181 — Guia de Luto

**Passos práticos e cuidado gentil, uma coisinha de cada vez.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1181/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1181 é um guia calmo para os lados prático e delicado do luto: documentos e avisos, pessoas, cuidado diário, memória e futuro. Acompanha o progresso por categoria e sugere os próximos menores passos — em qualquer ordem, em qualquer ritmo, ou nenhum hoje.

- Pássaros azul-céu sobre um horizonte calmo, cartões de vidro
- Progresso por categoria e próximos menores passos
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1181](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1181 demo
./bin/ara1181 guide exemplo/guia.json
./bin/ara1181 grafico assets/grafico.svg
./bin/ara1181 serve   # http://127.0.0.1:11810
make check
```

## Demo determinística

```text
ARA 1181 — Grief Guide (demo, 2026-12-17)
- Choose a support person                effort 1  people
- Regular meals and water                effort 1  care
- Plan the next month loosely            effort 2  future
- Write a letter, unsent                 effort 2  memory
- Notify bank and subscriptions          effort 3  practical
4/9 done · progress 44%
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

```json
{"items":[{"title":"Request death certificates","category":"practical","done":true,"effort":2}]}
```

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1181","porta":11810}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/guide` | analisa seu JSON |

## Testes

Os testes cobrem a lógica principal, os três idiomas da interface (mesmas chaves i18n em EN/PT/ES, seletor, preferência salva, inglês padrão) e os três READMEs. `make check` roda os testes, regenera o gráfico e compara, e executa a demo e o exemplo.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:11810`, sem rede externa, sem CDN, sem telemetria, sem conta. Seus dados ficam nos arquivos que você fornece.

## Limites honestos

Limites honestos: um organizador local e privado. Não substitui apoio profissional, médico ou psicológico, e não oferece aconselhamento de crise. Se estiver insuportável, procure uma pessoa de confiança ou uma linha de apoio local do seu país.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
