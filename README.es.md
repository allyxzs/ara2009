[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 2009 — Humanoid Balance Lab

> El equilibrio es caída controlada, medida paso a paso.

## Qué hace

Crea intuición sobre el equilibrio humanoide: altura del centro de masa, período del péndulo, velocidad de la marcha, margen de estabilidad y el punto de captura del siguiente paso.

Un robot más alto cae más despacio pero aterriza más fuerte: el período crece con la raíz de la altura. Si la oscilación supera medio pie, el margen se vuelve negativo: el paso es obligatorio.

The web interface is fully trilingual (English by default, Português, Español) with a visible selector and saved preference.

## Entradas

| Campo | | Valor demo |
|---|---|---|
| `height_m` | Altura del robot | 1.7 m |
| `mass_kg` | Masa | 65 kg |
| `step_length_m` | Longitud del paso | 0.45 m |
| `step_time_s` | Tiempo del paso | 0.6 s |
| `sway_cm` | Oscilación lateral | 6 cm |
| `foot_length_m` | Longitud del pie | 0.28 m |

## Métricas

| Métrica | | Resultado demo |
|---|---|---|
| `com_m` | Altura del centro de masa | 0.94 m |
| `period_s` | Período del péndulo | 1.94 s |
| `gait_ms` | Velocidad de la marcha | 0.75 m/s |
| `margin_cm` | Margen de estabilidad | 8.0 cm |
| `capture_m` | Punto de captura adelante | 0.232 m |
| `score` | Nota de equilibrio | 75.0 /100 |

## Demo (determinista, sin conexión)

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

## Captura de pantalla

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

Cero dependencias, solo biblioteca estándar. El servidor escucha solo en **127.0.0.1:20090**.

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

## Pruebas

`make check` ejecuta las pruebas (incluidas las comprobaciones trilingües EN/PT/ES), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el comando principal en el ejemplo.

## Privacidad

Local y privado: sin nube, sin telemetría, sin peticiones externas. Tu escenario nunca sale de esta máquina.

## Límites honestos

Modelo simplificado de péndulo invertido para aprender; los humanoides reales usan dinámica de cuerpo completo y sensores.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
