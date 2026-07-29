# Person Tris - Juego de Stacking 2D

Un juego de apilamiento de figuras de madera inspirado en acrobatas, donde debes construir la torre más alta posible manteniendo el equilibrio.

## 🎮 Cómo Jugar

1. Abre `index.html` en tu navegador web
2. Las piezas caen desde arriba automáticamente
3. Usa los controles para posicionar cada pieza
4. Construye la torre más alta sin que colapse

### Controles

- **← →** - Mover pieza horizontalmente
- **↑** - Rotar pieza 90°
- **↓** - Bajar más rápido (soft drop)
- **Espacio** - Drop instantáneo (hard drop)
- **P** - Pausar juego
- **R** - Reiniciar (después de game over)

## 🎯 Objetivo

Construir la torre más alta posible manteniendo el equilibrio. La torre tiene un **sistema de estabilidad** que se basa en la física real:

- ✅ **Estable (80-100%)**: Torre firme y segura
- ⚠️ **Inestable (50-79%)**: Torre comienza a tambalearse
- 🔶 **Peligro (20-49%)**: Torre muy inclinada
- 🔴 **Colapso (0-19%)**: ¡Torre cae! Game Over

## 🏗️ Tipos de Piezas

1. **Vertical** - Persona con brazos arriba (1×3) - Estabilidad media
2. **Horizontal** - Persona con brazos extendidos (3×1) - Alta estabilidad
3. **Cuclillas** - Persona agachada (2×1.5) - Muy alta estabilidad
4. **Diagonal** - Persona saltando (2×2) - Baja estabilidad

## 📊 Sistema de Puntuación

- **+10 puntos** por colocar cada pieza
- **+5 puntos/unidad** por altura de la torre
- Los puntos aumentan mientras más alta sea tu torre

## 🛠️ Tecnologías

- HTML5 Canvas
- JavaScript ES6+ (Vanilla)
- CSS3

## 📁 Estructura del Proyecto

```
person_tris/
├── index.html          # Archivo principal
├── css/
│   └── style.css       # Estilos del juego
├── js/
│   ├── main.js         # Game loop principal
│   ├── game.js         # Lógica del juego
│   ├── piece.js        # Definición de piezas
│   ├── physics.js      # Sistema de estabilidad
│   ├── input.js        # Controles
│   ├── renderer.js     # Renderizado
│   └── utils.js        # Utilidades
├── assets/
│   ├── sprites/        # Sprites de piezas (futuro)
│   └── sounds/         # Efectos de sonido (futuro)
└── resource/           # Referencias visuales
```

## 🚀 Estado del Desarrollo

### ✅ Fase 1: Fundamentos (MVP) - COMPLETADO

- [x] Setup del proyecto
- [x] Canvas y game loop básico
- [x] Sistema de piezas (4 tipos)
- [x] Spawn de piezas
- [x] Controles completos
- [x] Sistema de colisión
- [x] Sistema de físicas de equilibrio
- [x] Game over y reinicio
- [x] UI básica con estadísticas
- [x] Sistema de puntuación

### 🎯 Próximas Fases

- **Fase 2**: Efectos visuales mejorados y partículas
- **Fase 3**: Sistema de audio
- **Fase 4**: Features avanzadas (modos de juego, logros)

## 🎨 Características Actuales

- ✅ 60 FPS consistente
- ✅ Físicas de equilibrio simplificadas
- ✅ Sistema de estabilidad con indicador visual
- ✅ Efecto de tambaleo cuando la torre es inestable
- ✅ 4 tipos diferentes de piezas
- ✅ Progresión de dificultad (velocidad aumenta)
- ✅ High score guardado localmente
- ✅ Controles precisos y responsivos

## 📝 Notas de Desarrollo

- El juego usa físicas simplificadas (sin librería externa en MVP)
- Las piezas se representan como rectángulos de madera con textura simple
- El sistema de estabilidad se basa en el centro de masa de la torre

## 🎮 Tips para Jugar

1. **Construye una base amplia**: Las piezas horizontales son más estables
2. **Centra las piezas**: Mantén el centro de masa equilibrado
3. **No te apresures**: La precisión es más importante que la velocidad
4. **Usa rotación estratégicamente**: Cambia la orientación para mejor estabilidad
5. **Observa la barra de estabilidad**: El color te indica qué tan cerca estás del colapso

## 🏆 Récords

Tu high score se guarda automáticamente en el navegador. ¡Intenta superarte a ti mismo!

---

**Versión**: 1.0 (MVP)  
**Fecha**: Julio 2026  
**Autor**: Person Tris Team
