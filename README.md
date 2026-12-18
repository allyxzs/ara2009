[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 2009 — Humanoid Balance Lab

> Balance is controlled falling, measured one step at a time.

## What it does

Builds intuition for humanoid balance: center-of-mass height, pendulum period, gait speed, stability margin and the capture point where the next step must land.

A taller robot falls slower but lands harder: period grows with the square root of height. If sway exceeds half the foot, the stability margin turns negative: a step is mandatory.

The web interface is fully trilingual (English by default, Português, Español) with a visible selector and saved preference.

## Inputs

| Field | | Demo value |
|---|---|---|
| `height_m` | Robot height | 1.7 m |
| `mass_kg` | Mass | 65 kg |
| `step_length_m` | Step length | 0.45 m |
| `step_time_s` | Step time | 0.6 s |
| `sway_cm` | Side sway | 6 cm |
| `foot_length_m` | Foot length | 0.28 m |

## Metrics

| Metric | | Demo result |
|---|---|---|
| `com_m` | Center-of-mass height | 0.94 m |
| `period_s` | Pendulum period | 1.94 s |
| `gait_ms` | Gait speed | 0.75 m/s |
| `margin_cm` | Stability margin | 8.0 cm |
| `capture_m` | Capture point ahead | 0.232 m |
| `score` | Balance score | 75.0 /100 |

## Demo (deterministic, offline)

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

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

Zero dependencies, standard library only. The server binds **127.0.0.1:20090** only.

```console
./bin/ara2009 demo
./bin/ara2009 balance exemplo/cenario.json
./bin/ara2009 grafico assets/grafico.svg
./bin/ara2009 serve        # http://127.0.0.1:20090
./bin/ara2009 --version
```

## JSON API

- `GET /api/health` → `{"ok":true,"agente":"ara2009","porta":20090}`
- `GET /api/demo` → demo scenario result as JSON
- `POST /api/balance` → JSON body with the input fields above; missing fields use demo defaults, values are clamped to safe ranges

## Tests

`make check` runs the test suite (including trilingual EN/PT/ES checks), regenerates the chart and diffs it byte for byte, and runs the demo plus the main command on the example.

## Privacy

Local and private: no cloud, no telemetry, no external requests. Your scenario never leaves this machine.

## Honest limits

Simplified inverted-pendulum model for learning; real humanoids use full-body dynamics and sensors.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
