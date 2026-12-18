[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 2009 — Humanoid Balance Lab

> Equilíbrio é queda controlada, medida passo a passo.

## O que faz

Cria intuição sobre equilíbrio humanoide: altura do centro de massa, período do pêndulo, velocidade da marcha, margem de estabilidade e o ponto de captura do próximo passo.

Robô mais alto cai mais devagar, mas pousa mais forte: o período cresce com a raiz da altura. Se a oscilação passar de metade do pé, a margem fica negativa: o passo é obrigatório.

The web interface is fully trilingual (English by default, Português, Español) with a visible selector and saved preference.

## Entradas

| Campo | | Valor demo |
|---|---|---|
| `height_m` | Altura do robô | 1.7 m |
| `mass_kg` | Massa | 65 kg |
| `step_length_m` | Comprimento do passo | 0.45 m |
| `step_time_s` | Tempo do passo | 0.6 s |
| `sway_cm` | Oscilação lateral | 6 cm |
| `foot_length_m` | Comprimento do pé | 0.28 m |

## Métricas

| Métrica | | Resultado demo |
|---|---|---|
| `com_m` | Altura do centro de massa | 0.94 m |
| `period_s` | Período do pêndulo | 1.94 s |
| `gait_ms` | Velocidade da marcha | 0.75 m/s |
| `margin_cm` | Margem de estabilidade | 8.0 cm |
| `capture_m` | Ponto de captura à frente | 0.232 m |
| `score` | Nota de equilíbrio | 75.0 /100 |

## Demo (determinística, offline)

```console
$ ./bin/ara2009 demo
com_m: 0.94 m
period_s: 1.94 s
gait_ms: 0.75 m/s
margin_cm: 8.0 cm
capture_m: 0.232 m
score: 75.0 /100
verdict: good
```

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

Zero dependências, só biblioteca padrão. O servidor escuta só em **127.0.0.1:20090**.

```console
./bin/ara2009 demo
./bin/ara2009 balance exemplo/cenario.json
./bin/ara2009 grafico assets/grafico.svg
./bin/ara2009 serve        # http://127.0.0.1:20090
./bin/ara2009 --version
```

## API JSON

- `GET /api/health` → `{"ok":true,"agente":"ara2009","porta":20090}`
- `GET /api/demo` → demo scenario result as JSON
- `POST /api/balance` → JSON body with the input fields above; missing fields use demo defaults, values are clamped to safe ranges

## Testes

`make check` roda os testes (incluindo as conferências trilíngues EN/PT/ES), regenera o gráfico e compara byte a byte, e executa a demo e o comando principal no exemplo.

## Privacidade

Local e privado: sem nuvem, sem telemetria, sem requisições externas. Seu cenário nunca sai desta máquina.

## Limites honestos

Modelo simplificado de pêndulo invertido para aprender; humanoides reais usam dinâmica de corpo inteiro e sensores.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
