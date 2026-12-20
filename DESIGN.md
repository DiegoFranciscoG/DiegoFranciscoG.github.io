# Sistema de diseño

Estilo pastel con formas: paneles suaves en rosa, lila, menta y mantequilla, y cinco figuras de color
(círculo, elipse, sol, rayos y destello) que se repiten como marca. Todo vive en `src/styles/global.css`
como variables; los componentes usan nombres, nunca valores sueltos.

## Color

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--bg` | #fff7f9 | #1d1922 | Fondo de página |
| `--surface` | #ffffff | #2b2433 | Tarjetas y paneles blancos |
| `--surface-2` | #f6edf1 | #332b3c | Píldoras de stack y botones suaves |
| `--border` | #ecdde4 | #3d3447 | Bordes y divisores |
| `--text` | #2e2a33 | #f3eef5 | Texto y títulos |
| `--muted` | #5f5866 | #b7aec0 | Texto secundario |
| `--primary` | #6a3fd0 | #c7b3ff | Enlaces y foco |
| `--ink` | #2e2a33 | #f3eef5 | Botón principal (píldora) |
| `--pink` `--lilac` `--mint` `--butter` | pasteles | tonos oscuros | Fondos de paneles, en ese orden de rotación |
| `--shape-*` | teal, lila, sol, rosa, naranja | iguales | Solo figuras decorativas, nunca texto |

Contraste de texto mínimo 4,5:1 en todos los fondos (comprobado).

## Tipografía

Figtree (variable, autoalojada en `public/fonts`, licencia OFL). Pesos 400, 600 y 700.

| Rol | Tamaño | Peso |
|---|---|---|
| h1 | clamp(2.4rem → 4.2rem) | 600, interletrado −0,035em |
| h2 | clamp(2rem → 3rem) | 600 |
| Subtítulo de sección | clamp(1.5rem → 2rem) | 600 |
| h3 | 1.2–1.35rem | 700 |
| Cuerpo | 1.0625rem / 1.65 | 400 |
| Pequeño (stack, datos) | 0.85–0.95rem | 600 |

## Espaciado y forma

- Escala de 8 px; secciones con `clamp(3.5rem, …, 6rem)` de padding vertical; ancho máximo 72rem.
- Radios: 12px (captura dentro de tarjeta), 22px (tarjetas y paneles), 32px (portada y contacto), píldora 999px.
- Sin sombras: la profundidad viene del color de los paneles y de bordes de 1px.

## Componentes

- Botón principal: píldora `--ink`; secundario: píldora con borde; foco con anillo `--primary`.
- Tarjeta de proyecto: panel blanco con la captura sobre un marco pastel que rota rosa → lila → menta → mantequilla.
- Listas de proyectos: panel blanco con filas; cada área lleva su figura (círculo, elipse o destello).
- Habilidades: mosaico de paneles pastel; certificaciones: acordeón en panel blanco.

## Imágenes y movimiento

- Capturas reales de cada proyecto en 16:10. La foto va en círculo con anillo blanco.
- Un solo movimiento: los rayos del sol giran muy despacio en la portada; se detiene con "reducir movimiento".
