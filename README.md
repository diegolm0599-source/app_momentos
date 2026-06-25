# Handoff: Momentos de Sebastián

## Descripción general
**Momentos** es una web app mobile-first para el primer cumpleaños de Sebastián. Permite a los invitados dejar deseos escritos y a los organizadores revelar recuerdos especiales a lo largo del día, como si fuera un libro de recuerdos digital de lujo.

## Sobre los archivos de diseño
El archivo `Momentos.dc.html` en este paquete es una **referencia de diseño en HTML** — un prototipo funcional de alta fidelidad que muestra el aspecto visual y el comportamiento esperado. La tarea del desarrollador es **recrear este diseño en el stack de producción elegido** (React, Next.js, Vue, etc.), usando sus patrones y librerías propios. No se debe copiar ni desplegar el HTML directamente.

## Fidelidad
**Alta fidelidad (hi-fi).** El prototipo incluye colores finales, tipografía, espaciados, interacciones y animaciones exactas. El desarrollador debe recrear la UI con fidelidad pixel-perfect usando el framework de producción.

---

## Design Tokens

### Colores
| Token | Valor | Uso |
|---|---|---|
| `navy-deep` | `#1a0a2e` | Fondo principal, headers, botones primarios |
| `navy-dark` | `#130720` | Gradiente inferior del hero |
| `navy-hover` | `#2d1550` | Hover de botones primarios |
| `gold` | `#c9a96e` | Acento dorado principal |
| `gold-light` | `#e8c97a` | Gradiente de barra de progreso |
| `gold-hover` | `#dbb87d` | Hover del botón reveal |
| `bg-app` | `#f8f7f5` | Fondo de pantallas claras |
| `bg-card` | `#ffffff` | Fondo de cards |
| `bg-bottom-card` | `#faf9f7` | Card inferior de bienvenida |
| `bg-locked` | `#f3f1ee` | Cards de recuerdos bloqueados |
| `bg-special` | `#fff0f1` | Card final especial (rosa) |
| `text-primary` | `#1a1412` | Texto principal |
| `text-secondary` | `#7a7570` | Texto secundario |
| `text-tertiary` | `#a09b95` | Texto terciario / metadata |
| `text-muted` | `#b8b2ad` | Autor del recuerdo |
| `green-live` | `#22c55e` | Dot pulsante "EN VIVO" |
| `green-live-text` | `#4ade80` | Texto "EN VIVO" |
| `green-revealed-bg` | `#f0fdf4` | Fondo badge revelado |
| `green-revealed-text` | `#15803d` | Texto badge revelado |
| `red-special` | `#e11d48` | Texto badge "Final Especial" |
| `bg-body` | `#0e0e0e` | Fondo exterior de la app |

### Tipografía
| Rol | Fuente | Peso | Tamaño | Notas |
|---|---|---|---|---|
| Título hero | Playfair Display | 700 | 54px | letter-spacing: -1.5px, line-height: 1.0 |
| Subtítulo hero | Inter | 300 | 17px | italic, letter-spacing: 0.2px |
| Título de sección | Playfair Display | 700 | 22–30px | |
| Título de card revelada | Playfair Display | 700 | 22px | |
| Título de card bloqueada | Playfair Display | 600 | 19px | |
| Título reveal screen | Playfair Display | 700 | 30px | |
| Cuerpo / descripción | Inter | 400 | 14px | line-height: 1.58 |
| Botón primario | Inter | 600 | 16px | letter-spacing: 0.1px |
| Label de campo | Inter | 600 | 11px | text-transform: uppercase, letter-spacing: 1.1px |
| Badge / tag | Inter | 600 | 11px | |
| Tabs | Inter | 400/600 | 13px | |
| Metadata / autor | Inter | 500 | 12px | |

### Fuentes Google
```
Playfair Display: 400, 400 italic, 600, 700
Inter: 300, 400, 500, 600
```

### Espaciado y radios
| Propiedad | Valor |
|---|---|
| Container max-width | `380px` |
| Padding horizontal general | `20px` |
| Border radius cards grandes | `20px` |
| Border radius cards medianas | `16px` |
| Border radius botones | `14px` |
| Border radius inputs | `12px` |
| Border radius badges | `100px` (pill) |
| Border radius botones organizer | `10px` |
| Gap cards en lista | `16px` (margin-bottom) |

### Sombras
| Elemento | Sombra |
|---|---|
| Cards reveladas | `0 2px 18px rgba(0,0,0,0.07)` |
| Cards de deseos | `0 2px 14px rgba(0,0,0,0.06)` |
| Header sticky | `0 3px 24px rgba(0,0,0,0.18)` |
| Card inferior bienvenida | `0 -28px 60px rgba(0,0,0,0.45)` |
| Botón reveal (gold) | `0 6px 24px rgba(201,169,110,0.38)` |
| Emoji selector activo | `0 3px 12px rgba(201,169,110,0.22)` |

---

## Pantallas / Vistas

### 1. Bienvenida (Welcome)
**Propósito:** Pantalla de entrada. Presenta el evento y ofrece dos acciones principales.

**Layout:**
- `min-height: 100vh`, `display: flex`, `flex-direction: column`
- Fondo: `linear-gradient(170deg, #1f0d38 0%, #1a0a2e 55%, #130720 100%)`
- Capa de partículas: `position: absolute`, `inset: 0`, `overflow: hidden`, `pointer-events: none`
- Sección hero: `flex: 1`, centrado vertical y horizontal, `padding: 88px 28px 44px`
- Card inferior: `border-radius: 28px 28px 0 0`, `padding: 0 24px 52px`

**Partículas flotantes:**
- 20 divs `position: absolute`, circular, color `#c9a96e`, tamaños 2–5px
- Animación `floatUp` individual con distintos `animation-duration` (4–7.2s) y `animation-delay` (0–3s)
- Opacidades variadas entre 0.22 y 0.7
- Keyframe `floatUp`: sube de `bottom: -6px` hasta `-115vh`, rota 320°, fade in en 15%, fade out en 85%

**Elementos del hero** (centrado, `text-align: center`, animación `fadeSlideUp 0.9s ease both`):
- Badge "Primer año": pill con `background: rgba(201,169,110,0.1)`, `border: 1px solid rgba(201,169,110,0.28)`, emojis ✨ a ambos lados, texto 12px Inter 500, letter-spacing 2px uppercase, color `#c9a96e`, margin-bottom 38px
- H1 "Sebastián / cumple 1": 54px Playfair 700, blanco, letter-spacing -1.5px, margin-bottom 18px
- Subtítulo: 17px Inter 300 italic, `rgba(201,169,110,0.75)`, margin-bottom 34px
- Pill fecha "22 · Junio · 2026": `border: 1.5px solid rgba(201,169,110,0.32)`, 16px Playfair 500, color `#c9a96e`, letter-spacing 4.5px, padding 13px 30px

**Card inferior:**
- Drag handle: 32×4px, `#e0dbd5`, centrado, margin 18px auto 26px
- Párrafo descriptivo: 14px Inter, `#7a7570`, line-height 1.7, centrado, margin-bottom 26px
- Botón primario "Dejar mi deseo": width 100%, padding 17px, `background: #1a0a2e`, blanco, radius 14px, 16px Inter 600, margin-bottom 12px. Hover: `#2d1550`. Active: `scale(0.985)`
- Botón secundario "Ver el álbum": width 100%, padding 17px, `background: transparent`, `color: #1a0a2e`, `border: 1.5px solid rgba(26,10,46,0.18)`, radius 14px, 16px Inter 500. Hover: `rgba(26,10,46,0.04)`

---

### 2. Formulario de deseos (Form)
**Propósito:** El usuario escribe su nombre, su deseo y elige un emoji.

**Layout:**
- `min-height: 100vh`, `display: flex`, `flex-direction: column`, `background: #f8f7f5`

**Header oscuro:**
- `background: #1a0a2e`, `padding: 20px 20px 30px`
- Botón "← Volver": semi-transparente, `background: rgba(255,255,255,0.08)`, `border: 1px solid rgba(255,255,255,0.1)`, color `rgba(255,255,255,0.6)`, radius 10px, padding 8px 14px, 13px Inter, margin-bottom 24px
- H2 "Tu deseo para / Sebastián ✨": 30px Playfair 700, blanco, line-height 1.18

**Cuerpo del formulario:**
- `flex: 1`, `padding: 28px 20px 52px`, `overflow-y: auto`
- Labels: 11px Inter 600, color `#4a4643`, uppercase, letter-spacing 1.1px, margin-bottom 9px
- Inputs y textarea: `background: white`, `border: 1.5px solid #e5e1da`, radius 12px, 15px Inter, color `#1a1412`, padding 15px 16px. Focus: `border-color: #c9a96e`, `box-shadow: 0 0 0 3px rgba(201,169,110,0.14)`
- Textarea: `rows: 5`, `resize: none`, `line-height: 1.55`

**Grid de emojis:**
- `display: grid`, `grid-template-columns: repeat(4, 1fr)`, `gap: 10px`
- Emojis: 🎈 ⭐ 🌟 🎂 💛 🦋 🌈 🍀
- Botón NO seleccionado: `height: 70px`, `background: white`, `border: 1.5px solid #e5e1da`, radius 14px, font-size 28px. Hover: `border-color: #c9a96e`, `background: #fdf7ec`
- Botón SELECCIONADO: `background: #fdf7ec`, `border: 2px solid #c9a96e`, `box-shadow: 0 3px 12px rgba(201,169,110,0.22)`

**Botón "Enviar mi deseo ✨":**
- Width 100%, padding 17px, `background: #1a0a2e`, blanco, radius 14px, 16px Inter 600. Hover: `#2d1550`. Active: `scale(0.985)`

**Validación:** Solo envía si `nombre.trim()` y `mensaje.trim()` son non-empty. Tras enviar: navegar a pantalla Álbum, tab Deseos.

---

### 3. Álbum (pantalla principal)
**Propósito:** Ver los recuerdos, los deseos enviados y controlar los reveals.

**Layout:**
- `min-height: 100vh`, `background: #f8f7f5`
- Header sticky: `position: sticky`, `top: 0`, `z-index: 100`, `box-shadow: 0 3px 24px rgba(0,0,0,0.18)`

**Header oscuro (sticky):**
- `background: #1a0a2e`, `padding: 18px 20px 16px`
- Fila 1: Botón "← Inicio" (igual al "← Volver") | Título "Momentos de Sebastián" (16px Playfair 600, centrado) | Spacer 72px
- Fila 2: Badge "EN VIVO" (dot verde pulsante + texto 10px Inter 600 `#4ade80`, `background: rgba(34,197,94,0.1)`, `border: 1px solid rgba(34,197,94,0.18)`, radius 20px, padding 4px 11px) | Contador "X de 6 recuerdos revelados" (12px Inter, `rgba(255,255,255,0.48)`)
- Fila 3: Barra de progreso — contenedor `background: rgba(255,255,255,0.1)`, altura 4px, radius 3px. Relleno: `background: linear-gradient(90deg, #c9a96e, #e8c97a)`, animado `transition: width 0.7s cubic-bezier(.34,1.56,.64,1)`
- Dot pulsante: 6×6px, `#22c55e`, animación `pulseDot 1.5s infinite` (opacity 1 → 0.3 → 1)

**Tabs:**
- `background: #f8f7f5`, `border-bottom: 1.5px solid #e8e4df`
- Tres botones de igual ancho (`flex: 1`): Álbum / Deseos / Organizador
- Tab activo: `font-weight: 600`, `color: #1a0a2e`, `border-bottom: 2px solid #c9a96e`
- Tab inactivo: `font-weight: 400`, `color: #a09b95`, `border-bottom: 2px solid transparent`
- Transición: `color 0.2s, border-color 0.2s`

---

### 3a. Tab Álbum — Cards de recuerdos
**Contenedor:** `padding: 20px 20px 64px`

**Card revelada:**
- `background: white`, radius 20px, `overflow: hidden`, `box-shadow: 0 2px 18px rgba(0,0,0,0.07)`, margin-bottom 16px
- Banner superior: fondo pastel propio de cada recuerdo (ver datos), `padding: 30px 20px`, `min-height: 126px`, flex column centrado, `gap: 9px`
  - Emoji: 66px
  - Badge "✅ Revelado": `background: rgba(21,128,61,0.09)`, `border: 1px solid rgba(21,128,61,0.16)`, pill, 11px Inter 600, `color: #15803d`
- Cuerpo: `padding: 18px 20px 22px`
  - Título: 22px Playfair 700, `#1a1412`, margin-bottom 9px
  - Descripción: 14px Inter, `#7a7570`, line-height 1.58, margin-bottom 12px
  - Autor "Por X": 12px Inter 500, `#b8b2ad` (solo si existe)

**Card bloqueada (regular):**
- `background: #f3f1ee`, radius 20px, `padding: 34px 20px 26px`, flex column centrado, gap 12px
- Icono 🔒 en círculo: 56×56px, `background: rgba(0,0,0,0.07)`, `border-radius: 50%`, emoji 26px
- Título: 19px Playfair 600, `#4a4643`
- Pill horario: `background: rgba(0,0,0,0.05)`, pill, emoji ⏰ + texto "Se revela a las HH:MM", 13px Inter 500, `#7a7570`

**Card final especial (📸):**
- `background: linear-gradient(135deg, #fff5f6, #fff0f1)`, radius 20px, `border: 1px solid rgba(244,63,94,0.1)`, `padding: 38px 20px 30px`
- Emoji 📸: 58px
- Badge "🌟 Final Especial": `background: rgba(225,29,72,0.07)`, `border: 1px solid rgba(225,29,72,0.13)`, pill, 11px Inter 700, uppercase, `color: #e11d48`
- Título: 20px Playfair 600, `#4a3040`
- Subtítulo "El gran final del día": 13px Inter, `#9b7d7d`

**Datos de los 6 recuerdos:**
```js
[
  { title: 'La primera sonrisa', emoji: '😊', desc: '...', author: 'Mamá', revealed: true, bg: '#fef9ee' },
  { title: 'Sus primeros pasos', emoji: '👣', desc: '...', author: 'Papá', revealed: true, bg: '#eff6ff' },
  { title: 'El primer "mamá"', emoji: '💬', desc: '...', unlockTime: '15:00', revealed: false, bg: '#f0fdf4' },
  { title: 'La primera aventura', emoji: '🌟', desc: '...', unlockTime: '16:30', revealed: false, bg: '#fefce8' },
  { title: 'El abrazo más largo', emoji: '🤗', desc: '...', unlockTime: '18:00', revealed: false, bg: '#fdf4ff' },
  { title: 'La foto del momento', emoji: '📸', desc: '...', isSpecial: true, revealed: false, bg: '#fff1f2' },
]
```

---

### 3b. Tab Deseos
**Estado vacío:**
- Centrado vertical, `padding: 76px 32px`
- Emoji 💌 (58px) + título 23px Playfair + párrafo 14px Inter `#9b9590` + botón "Dejar mi deseo" (dark)

**Con deseos:**
- Lista de cards: `background: white`, radius 16px, padding 20px, `box-shadow: 0 2px 14px rgba(0,0,0,0.06)`
- Fila superior: emoji (30px) + nombre en negrita 15px Inter 600
- Mensaje: 14px Inter italic, `#7a7570`, entre comillas

---

### 3c. Tab Organizador
**Layout:** `padding: 24px 20px 64px`
- Título 22px Playfair 700 + subtítulo 13px Inter `#9b9590`
- Lista de los 6 recuerdos: `background: white`, radius 14px, `padding: 14px 16px`, flex row, gap 12px, `box-shadow: 0 1px 8px rgba(0,0,0,0.05)`
  - Emoji 28px (flex-shrink 0)
  - Columna de texto: título 14px Inter 600 (truncado con ellipsis) + estado 12px Inter `#a09b95`
  - Botón por recuerdo:
    - **Revelado (disabled):** `background: #f0fdf4`, `color: #22c55e`, `border: 1px solid rgba(34,197,94,0.2)`, radius 10px, 11px Inter 600, `cursor: not-allowed`
    - **Por revelar:** `background: #1a0a2e`, `color: #c9a96e`, radius 10px, 12px Inter 600, `cursor: pointer`. Hover: `#2d1550`

Textos de estado:
- Revelado → `"Revelado ✅"`
- Con hora → `"Programado a las HH:MM"`
- Final especial → `"Gran final 🌟"`

---

### 4. Pantalla Reveal (inline en Álbum)
**Propósito:** Confirmación animada antes de marcar un recuerdo como revelado. Aparece en el área de contenido, sustituyendo los tabs.

**Layout:**
- `background: #1a0a2e`, `min-height: 72vh`, flex column, items centrados, `padding: 28px 24px 72px`, `gap: 28px`
- Animación de entrada: `fadeSlideUp 0.45s ease both`

**Elementos:**
- Botón "← Volver" (top-left, igual al estilo de headers oscuros)
- Emoji del recuerdo: 92px, `animation: bounceMem 1.3s ease-in-out infinite`, `filter: drop-shadow(0 12px 32px rgba(201,169,110,0.28))`
- Eyebrow "¡Nuevo recuerdo revelado!": 11px Inter 600, `#c9a96e`, uppercase, letter-spacing 2.5px
- Título: 30px Playfair 700, blanco, line-height 1.1
- Descripción: 15px Inter, `rgba(255,255,255,0.48)`, line-height 1.6
- Botón "Ver el recuerdo ✨": width 100%, padding 18px, `background: #c9a96e`, `color: #1a0a2e`, radius 14px, 16px Inter 700, `box-shadow: 0 6px 24px rgba(201,169,110,0.38)`. Hover: `#dbb87d`. Active: `scale(0.98)`

**Animación bounceMem:**
```css
@keyframes bounceMem {
  0%, 100% { transform: translateY(0) scale(1); }
  45%       { transform: translateY(-18px) scale(1.07); }
  65%       { transform: translateY(-7px) scale(1.02); }
}
```

---

## Interacciones y navegación

| Acción | Resultado |
|---|---|
| "Dejar mi deseo" | Navega a pantalla Form |
| "Ver el álbum" | Navega a pantalla Álbum, tab Álbum |
| "← Volver" en Form | Navega a Bienvenida |
| Enviar deseo (válido) | Guarda deseo, navega a Álbum tab Deseos |
| "← Inicio" en Álbum | Navega a Bienvenida |
| Click en tab | Cambia tab activo |
| "Revelar" en Organizador | Muestra pantalla Reveal inline |
| "← Volver" en Reveal | Cancela, vuelve al tab anterior |
| "Ver el recuerdo ✨" | Marca memoria como revelada, actualiza contador + progreso, navega a tab Álbum |

---

## Estado de la aplicación

```ts
interface Memory {
  title: string
  emoji: string
  desc: string
  author: string | null
  revealed: boolean
  unlockTime: string | null   // e.g. "15:00"
  isSpecial: boolean
  bg: string                  // color hex del banner
}

interface Wish {
  id: number
  name: string
  message: string
  emoji: string
}

interface AppState {
  screen: 'welcome' | 'form' | 'album'
  albumTab: 'album' | 'deseos' | 'organizador'
  selectedEmoji: string
  formName: string
  formMessage: string
  wishes: Wish[]
  showReveal: boolean
  revealIndex: number | null
  memories: Memory[]
}
```

---

## Persistencia (localStorage)
La clave `momentos_seb_v1` guarda:
```json
{
  "revealed": [true, true, false, false, false, false],
  "wishes": [{ "id": 1234, "name": "Ana", "message": "...", "emoji": "🎈" }]
}
```
- Se lee al montar la app
- Se escribe en cada actualización de estado

---

## Animaciones CSS

```css
@keyframes floatUp {
  0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
  15%  { opacity: 1; }
  85%  { opacity: 0.55; }
  100% { transform: translateY(-115vh) rotate(320deg); opacity: 0; }
}
@keyframes bounceMem {
  0%, 100% { transform: translateY(0) scale(1); }
  45%      { transform: translateY(-18px) scale(1.07); }
  65%      { transform: translateY(-7px) scale(1.02); }
}
@keyframes pulseDot {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.3; }
}
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

---

## Assets
- Sin imágenes externas. Toda la iconografía usa emojis nativos del sistema.
- Fuentes: Google Fonts (Playfair Display + Inter, cargadas desde CDN o self-hosted)

## Archivos incluidos
- `Momentos.dc.html` — Prototipo HTML completo de alta fidelidad, 5 pantallas completamente funcionales con navegación e interacciones reales.

---

## Notas para el desarrollador
1. La app es **single-page**, sin router. El estado `screen` controla qué pantalla se muestra.
2. El **max-width de 380px** centrado en pantalla es el límite del contenedor de la app.
3. Los recuerdos 1 y 2 se muestran ya revelados por defecto para demo. En producción, todos empezarían bloqueados.
4. El flujo de reveal se puede conectar a un backend real (webhooks, Supabase, etc.) para revelar recuerdos en tiempo real entre dispositivos.
5. La **barra de progreso** tiene una animación spring (`cubic-bezier(.34,1.56,.64,1)`) que produce un ligero overshoot agradable.
