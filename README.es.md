<p align="center"><img src="assets/demo.gif" alt="ARA 1181 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1181 logo" width="120"></p>

# ARA 1181 — Guía de Duelo

**Pasos prácticos y cuidado amable, una cosita a la vez.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1181/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1181 es una guía tranquila para los lados práctico y delicado del duelo: documentos y avisos, personas, cuidado diario, memoria y futuro. Sigue el progreso por categoría y sugiere los próximos pasos más pequeños, en cualquier orden, a cualquier ritmo, o ninguno hoy.

- Pájaros azul cielo sobre un horizonte tranquilo, tarjetas de cristal
- Progreso por categoría y próximos pasos más pequeños
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1181](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1181 demo
./bin/ara1181 guide exemplo/guia.json
./bin/ara1181 grafico assets/grafico.svg
./bin/ara1181 serve   # http://127.0.0.1:11810
make check
```

## Demo determinista

```text
ARA 1181 — Grief Guide (demo, 2026-12-17)
- Choose a support person                effort 1  people
- Regular meals and water                effort 1  care
- Plan the next month loosely            effort 2  future
- Write a letter, unsent                 effort 2  memory
- Notify bank and subscriptions          effort 3  practical
4/9 done · progress 44%
```

## Ejemplo de entrada

Ver [`exemplo/`](exemplo/): datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

```json
{"items":[{"title":"Request death certificates","category":"practical","done":true,"effort":2}]}
```

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1181","porta":11810}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/guide` | analiza tu JSON |

## Pruebas

Las pruebas cubren la lógica principal, los tres idiomas de la interfaz (mismas claves i18n en EN/PT/ES, selector, preferencia guardada, inglés predeterminado) y los tres README. `make check` ejecuta las pruebas, regenera el gráfico y lo compara, y corre la demo y el ejemplo.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:11810`, sin red externa, sin CDN, sin telemetría, sin cuenta. Tus datos quedan en los archivos que aportas.

## Límites honestos

Límites honestos: un organizador local y privado. No sustituye el apoyo profesional, médico o psicológico, y no ofrece asesoramiento en crisis. Si se vuelve insoportable, busca a una persona de confianza o una línea de apoyo local de tu país.

## Licencia

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
