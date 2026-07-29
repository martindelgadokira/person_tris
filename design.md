# Person Tris - Game Design Document

## 1. Concepto del Juego

**Person Tris** es un juego de **stacking/apilamiento 2D** donde figuras de personas de madera caen desde arriba y debes construir la torre más alta posible sin que colapse.

### Diferenciador Principal
- **Piezas que caen**: Como Tetris, pero sin grid rígido ni líneas que desaparecen
- **Físicas de equilibrio**: Las figuras deben apilarse con balance real, como acrobatas de madera
- **Objetivo único**: Construir la torre más alta y estable posible

---

## 2. Mecánicas del Juego

### Core Loop
1. Una pieza (figura humana) aparece en la parte superior de la pantalla
2. La pieza cae lentamente hacia abajo
3. El jugador puede:
   - Mover la pieza horizontalmente (← →)
   - Rotarla (↑)
   - Acelerar la caída (↓)
   - Drop instantáneo (Espacio)
4. La pieza se "apoya" sobre las piezas debajo con física de equilibrio
5. Si la torre se desequilibra demasiado, las piezas caen y es **Game Over**
6. El jugador intenta construir la torre más alta posible

### Piezas (Figuras de Madera)
Basadas en las referencias visuales de acrobatas de madera:

| Pieza | Descripción | Dimensiones | Estabilidad |
|-------|-------------|-------------|-------------|
| **Vertical** | Persona con brazos arriba (Y) | 1 × 3 unidades | ★★☆ Media |
| **Horizontal** | Persona con brazos extendidos (—) | 3 × 1 unidades | ★★★ Alta |
| **Cuclillas** | Persona agachada (⌒) | 2 × 1.5 unidades | ★★★★ Muy alta |
| **Diagonal** | Persona saltando (/) | 2 × 2 unidades | ★☆☆ Baja |

**Fase 2 (después de MVP)**:
- **Dúo**: Dos personas tomadas de las manos
- **Trío Pirámide**: Tres personas formando pirámide

### Sistema de Estabilidad (Físicas)

#### Centro de Gravedad
- Cada pieza tiene un **centro de masa** (CM)
- La torre se mantiene estable si el CM total está sobre la base
- Si el CM se desplaza fuera, la torre comienza a inclinarse

#### Estados de Estabilidad
```
Estable (100%)     → Verde  → Torre firme
Inestable (50-99%) → Amarillo → Torre tambalea
Peligro (20-49%)   → Naranja → Torre se inclina
Colapso (0-19%)    → Rojo    → Torre cae = Game Over
```

#### Factores de Estabilidad
- **Base amplia**: Piezas horizontales son más estables
- **Altura**: Más alto = más difícil balancear
- **Desplazamiento lateral**: Si una pieza sobresale mucho, reduce estabilidad
- **Momentum**: Piezas que caen muy rápido pueden desestabilizar

### Controles
- **← / →**: Mover pieza horizontalmente mientras cae
- **↓**: Bajar más rápido (soft drop)
- **↑**: Rotar pieza 90° (cambiar orientación)
- **Espacio**: Drop instantáneo (hard drop)
- **P**: Pausa
- **R**: Reiniciar (después de game over)

### Sistema de Puntuación
```javascript
// Sistema de puntos
Colocar pieza exitosamente:      10 puntos
Por cada unidad de altura:       5 puntos/unidad
Bonificación de estabilidad:     50 puntos (si estabilidad > 80%)
Perfect Landing:                 100 puntos (si CM está centrado perfectamente)
Combo (sin desestabilizar):      × nivel actual

// Ejemplo
Altura = 15 unidades
Perfect Landing = +100
Altura bonus = 15 × 5 = 75
Combo × 3 = (100 + 75) × 3 = 525 puntos
```

### Condiciones de Juego

**Game Over**:
- La estabilidad de la torre llega a 0%
- Una o más piezas caen fuera de la pantalla
- La torre colapsa completamente

**Progresión de Dificultad**:
- Cada 5 piezas colocadas → velocidad de caída aumenta 10%
- Cada nivel → piezas más difíciles aparecen con más frecuencia

---

## 3. Recursos y Tecnologías

### Stack Tecnológico
- **HTML5 Canvas** - Rendering del juego
- **Vanilla JavaScript (ES6+)** - Lógica del juego
- **CSS3** - Estilos y animaciones UI
- **Física Simple** - Implementación propia (MVP sin librerías)
  - Fase posterior: Matter.js para físicas avanzadas

### Assets Visuales (Basados en Referencias)
- **Estilo**: Figuras de madera planas (inspiradas en las imágenes de referencia)
- **Paleta de colores**: 
  - Madera natural: `#D4A574`, `#B8956A`, `#8B6F47`
  - Fondo: `#F5F5F5` o gradiente neutro
  - UI: Acentos en `#FF6B6B` (peligro), `#4ECDC4` (éxito)
- **Elementos necesarios**:
  - Sprites de 4 tipos de piezas (SVG o PNG)
  - Textura de madera sutil
  - Efectos de partículas al colocar pieza
  - Indicador visual de estabilidad (barra o color)
  - Efecto de tambaleo/shake cuando torre es inestable

### Dimensiones del Canvas
```javascript
const GAME_CONFIG = {
  canvasWidth: 800,
  canvasHeight: 600,
  gameArea: { width: 400, height: 600 },  // Área de juego
  uiPanel: { width: 400, height: 600 }     // Panel lateral (score, next piece)
};
```

---

## 4. Estructura del Proyecto

```
person_tris/
├── index.html              # Archivo principal
├── css/
│   └── style.css           # Estilos del juego + UI
├── js/
│   ├── main.js             # Inicialización y game loop
│   ├── game.js             # Gestión de estado del juego
│   ├── piece.js            # Clase Piece + definiciones
│   ├── physics.js          # Sistema de estabilidad simple
│   ├── input.js            # Manejo de controles
│   ├── renderer.js         # Rendering del canvas
│   └── utils.js            # Funciones auxiliares
├── assets/
│   ├── sprites/
│   │   ├── piece-vertical.svg
│   │   ├── piece-horizontal.svg
│   │   ├── piece-crouch.svg
│   │   └── piece-diagonal.svg
│   └── sounds/             # (Fase 4)
│       ├── place.mp3
│       └── collapse.mp3
└── resource/               # Imágenes de referencia
    ├── Captura de pantalla 2026-07-28 204152.png
    └── il_fullxfull.3430048219_66va.webp
```

---

## 5. Roadmap de Desarrollo

### MVP - Fase 1: Fundamentos (Semana 1)
- [x] Setup del proyecto HTML/CSS
- [ ] Canvas y game loop básico (requestAnimationFrame)
- [ ] Sistema de piezas básico (4 tipos)
- [ ] Spawn de piezas desde arriba
- [ ] Controles: mover, rotar, drop
- [ ] Colisión básica (piezas no se superponen)
- [ ] Game Over simple (si toca el tope)

**Entregable**: Juego donde piezas caen y se apilan (sin físicas aún)

---

### Fase 2: Físicas de Equilibrio (Semana 2)
- [ ] Sistema de centro de masa
- [ ] Cálculo de estabilidad por pieza
- [ ] Efecto de tambaleo visual
- [ ] Detección de colapso
- [ ] Animación de caída de piezas inestables
- [ ] Indicador visual de estabilidad (barra o color)

**Entregable**: Juego con físicas de equilibrio funcionales

---

### Fase 3: Game Feel & Polish (Semana 3)
- [ ] Sistema de puntuación completo
- [ ] Progresión de dificultad
- [ ] Preview de siguiente pieza
- [ ] Efectos visuales:
  - Partículas al colocar pieza
  - Shake de cámara al colapsar
  - Trail de la pieza cayendo
- [ ] UI completa (score, altura, record)
- [ ] Menú de inicio
- [ ] Pantalla de Game Over con stats

**Entregable**: Juego pulido y jugable

---

### Fase 4: Features Avanzadas (Opcional)
- [ ] Integrar Matter.js para físicas realistas
- [ ] Sonidos (place, collapse, combo)
- [ ] Música de fondo
- [ ] Modo de juego adicional (contrarreloj)
- [ ] Sistema de logros
- [ ] Leaderboard local (localStorage)
- [ ] Piezas adicionales (Dúo, Trío)
- [ ] Responsive design (mobile)

**Entregable**: Juego completo y expandible

---

## 6. Inspiraciones y Referencias

### Juegos
- **Tetris** - Mecánica de piezas cayendo desde arriba
- **Jenga** - Equilibrio y tensión
- **Tricky Towers** (Nintendo Switch) - Físicas de apilamiento con piezas de Tetris
- **Stack** (mobile) - Timing y precisión
- **World of Goo** - Físicas divertidas y visuales cartoon

### Referencias Visuales
- **Wooden Stacking Acrobats** (juguetes tradicionales) - Estética principal
- Imágenes de referencia en `/resource/`
  - Figuras de madera planas
  - Estilo simple y minimalista
  - Conexiones tipo puzzle

### Mecánicas Únicas
- **NO hay grid rígido** - Las piezas se apoyan con física real
- **NO desaparecen líneas** - La torre crece continuamente
- **Objetivo: Altura vs. Estabilidad** - Balance entre riesgo y recompensa

---

## 7. ¿Por qué será divertido?

### Loop de Engagement
1. **Tensión creciente**: Cada pieza que agregas aumenta el riesgo
2. **"Un turno más" syndrome**: "Solo una pieza más para batir mi récord"
3. **Recompensa visual**: Ver tu torre alta y estable es satisfactorio
4. **Aprendizaje activo**: Mejoras con cada partida
5. **Momentos épicos**: Cuando logras estabilizar una torre que estaba por caer

### Factores de Diversión

#### 1. **Imprevisibilidad Controlada**
- Sabes qué pieza viene, pero no cómo se comportará exactamente
- Las físicas hacen que cada partida sea única

#### 2. **Decisiones Significativas**
- ¿Colocar rápido para más puntos?
- ¿Tomar más tiempo para mejor posición?
- ¿Arriesgar con pieza difícil o jugar seguro?

#### 3. **Feedback Inmediato**
- Ves al instante si tu decisión fue buena o mala
- La barra de estabilidad te guía
- Los efectos visuales refuerzan la acción

#### 4. **Curva de Dificultad Natural**
- Empieza fácil (piezas en el suelo)
- Se vuelve progresivamente más difícil (torre alta)
- Cada jugador encuentra su límite

#### 5. **Satisfacción de Maestría**
- Aprendes qué piezas son más estables
- Desarrollas estrategias (base ancha primero)
- Cada récord personal se siente como logro

### Comparación con Otros Juegos

| Aspecto | Tetris | Jenga | Person Tris |
|---------|--------|-------|-------------|
| Velocidad | ⚡ Rápido | 🐢 Lento | ⚡ Medio |
| Física | ❌ No | ✅ Real | ✅ Simplificada |
| Objetivo | Líneas | Extraer | Apilar |
| Tensión | Alta | Muy alta | Alta |
| Rejugabilidad | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 8. Métricas de Éxito

### Objetivos del Juego
- [ ] Partida promedio: 2-5 minutos
- [ ] Tasa de rejugabilidad: >70% juegan 2+ partidas
- [ ] Curva de aprendizaje: Mejora visible en primeras 5 partidas
- [ ] "Fun factor": Player sonríe al ver colapso épico

### Indicadores Técnicos
- [ ] 60 FPS consistente
- [ ] Físicas se sienten "justas" (no bugs frustrantes)
- [ ] Controles responden <50ms
- [ ] Carga inicial <2 segundos

---

*Documento de diseño actualizado - Person Tris v2.0 - Julio 2026*
