# Person Tris - Lista de Tareas de Desarrollo

**Proyecto**: Person Tris - Juego de Stacking 2D  
**Fecha inicio**: 28 de Julio, 2026  
**Fase actual**: MVP - Fase 1 (Fundamentos)

---

## 📋 Estado General

| Fase | Estado | Progreso | Duración Estimada |
|------|--------|----------|-------------------|
| Fase 1: Fundamentos | � Completado | 100% | 1 semana |
| Fase 2: Físicas | 🟢 Completado | 100% | 1 semana |
| Fase 3: Polish | ⚪ Pendiente | 0% | 1 semana |
| Fase 4: Avanzado | ⚪ Pendiente | 0% | Opcional |

---

## 🎯 MVP - FASE 1: FUNDAMENTOS (Semana 1)

**Objetivo**: Juego jugable donde piezas caen y se apilan (sin físicas complejas)

### 1.1 Setup Inicial del Proyecto
- [x] ✅ Crear estructura de carpetas
- [x] ✅ Crear `index.html` con estructura básica
- [x] ✅ Crear `css/style.css` con reset CSS
- [x] ✅ Crear archivos JS base (main.js, game.js, piece.js, etc.)
- [x] ✅ Configurar canvas HTML5 (800x600px)
- [x] ✅ Probar que todo carga correctamente

**Criterio de aceptación**: Abrir index.html muestra un canvas negro/gris ✅

---

### 1.2 Game Loop Básico
- [x] ✅ Implementar `requestAnimationFrame` loop en main.js
- [x] ✅ Crear sistema de FPS/delta time
- [x] ✅ Implementar métodos `update()` y `render()`
- [x] ✅ Agregar contador de FPS para debug
- [x] ✅ Probar que el loop corre a 60 FPS

**Criterio de aceptación**: Canvas actualiza 60 veces por segundo, FPS se muestra en consola ✅

---

### 1.3 Sistema de Piezas Básico
- [x] ✅ Crear clase `Piece` en piece.js
- [x] ✅ Definir 4 tipos de piezas (Vertical, Horizontal, Cuclillas, Diagonal)
- [x] ✅ Implementar propiedades: posición (x, y), dimensiones, tipo
- [x] ✅ Crear método `draw()` para renderizar pieza (rectángulos por ahora)
- [x] ✅ Implementar rotación básica (cambiar dimensiones 90°)
- [x] ✅ Probar renderizado de las 4 piezas en canvas

**Criterio de aceptación**: Se pueden crear y dibujar las 4 piezas diferentes ✅

---

### 1.4 Sistema de Spawn
- [x] ✅ Crear función `spawnNewPiece()` en game.js
- [x] ✅ Pieza aparece en posición superior centrada
- [x] ✅ Selección aleatoria de tipo de pieza
- [x] ✅ Implementar estado de juego (PLAYING, GAME_OVER)
- [x] ✅ Probar spawn continuo de piezas

**Criterio de aceptación**: Cada 2 segundos aparece una nueva pieza arriba ✅

---

### 1.5 Sistema de Caída
- [x] ✅ Implementar velocidad de caída (pixeles por frame)
- [x] ✅ Actualizar posición Y de la pieza activa en `update()`
- [x] ✅ Crear variable de velocidad ajustable
- [x] ✅ Implementar soft drop (↓ aumenta velocidad temporalmente)
- [x] ✅ Implementar hard drop (Espacio → caída instantánea)
- [x] ✅ Probar que pieza cae suavemente

**Criterio de aceptación**: Pieza cae desde arriba a velocidad constante ✅

---

### 1.6 Sistema de Controles (input.js)
- [x] ✅ Capturar eventos de teclado (keydown/keyup)
- [x] ✅ Implementar movimiento horizontal (← →)
- [x] ✅ Límites de canvas (pieza no sale de los bordes)
- [x] ✅ Implementar rotación con ↑
- [x] ✅ Implementar soft drop (↓)
- [x] ✅ Implementar hard drop (Espacio)
- [x] ✅ Implementar pausa (P)
- [x] ✅ Probar todos los controles

**Criterio de aceptación**: Todos los controles funcionan correctamente ✅

---

### 1.7 Sistema de Colisión Básico
- [x] ✅ Crear array de piezas colocadas `placedPieces[]`
- [x] ✅ Implementar detección de colisión con el suelo
- [x] ✅ Implementar detección de colisión con otras piezas (AABB)
- [x] ✅ Cuando hay colisión → pieza se "congela" y se agrega al array
- [x] ✅ Spawn de nueva pieza después de colocar
- [x] ✅ Probar apilamiento de múltiples piezas

**Criterio de aceptación**: Piezas se apilan una sobre otra sin superponerse ✅

---

### 1.8 Game Over Básico
- [x] ✅ Detectar si nueva pieza colisiona inmediatamente al spawn
- [x] ✅ Cambiar estado a GAME_OVER
- [x] ✅ Mostrar mensaje "GAME OVER" en canvas
- [x] ✅ Implementar reinicio con tecla R
- [x] ✅ Probar condición de game over

**Criterio de aceptación**: Juego termina cuando torre llega al tope ✅

---

### 1.9 UI Básica
- [x] ✅ Crear panel lateral en CSS (400x600px)
- [x] ✅ Mostrar puntuación actual (sin cálculo complejo aún)
- [x] ✅ Mostrar cantidad de piezas colocadas
- [x] ✅ Mostrar controles en pantalla
- [x] ✅ Estilizar con paleta de colores del design doc

**Criterio de aceptación**: Panel lateral muestra info básica del juego ✅

---

### 1.10 Testing y Refinamiento MVP
- [x] ✅ Probar todas las mecánicas juntas
- [x] ✅ Ajustar velocidades para que sea jugable
- [x] ✅ Corregir bugs de colisión
- [x] ✅ Optimizar rendimiento (60 FPS consistente)
- [x] ✅ Primera sesión de playtesting interno

**Criterio de aceptación**: Juego es jugable de inicio a fin sin crashes ✅

---

## 🎮 FASE 2: FÍSICAS DE EQUILIBRIO (Semana 2)

**Objetivo**: Implementar sistema de estabilidad y balance

### 2.1 Sistema de Centro de Masa
- [x] ✅ Crear clase/módulo `physics.js`
- [x] ✅ Implementar cálculo de centro de masa por pieza
- [x] ✅ Calcular centro de masa total de la torre
- [x] ✅ Visualizar CM en canvas (punto rojo para debug)
- [x] ✅ Probar que CM se actualiza correctamente

**Criterio de aceptación**: CM de la torre se calcula y visualiza correctamente ✅

---

### 2.2 Cálculo de Estabilidad
- [x] ✅ Implementar función `calculateStability(tower)`
- [x] ✅ Lógica: CM sobre base → 100%, fuera → 0-99%
- [x] ✅ Crear 4 estados (Estable, Inestable, Peligro, Colapso)
- [x] ✅ Actualizar estabilidad cada frame
- [x] ✅ Log de estabilidad en consola para debug

**Criterio de aceptación**: Estabilidad cambia según posición de piezas ✅

---

### 2.3 Efecto de Tambaleo Visual
- [x] ✅ Cuando estabilidad < 80% → aplicar shake a la torre
- [x] ✅ Implementar oscilación suave (sin librería de física)
- [x] ✅ Intensidad del shake proporcional a inestabilidad
- [x] ✅ Aplicar traslación X/Y aleatoria a piezas
- [x] ✅ Probar efecto visual

**Criterio de aceptación**: Torre tambalea visualmente cuando es inestable ✅

---

### 2.4 Detección de Colapso
- [x] ✅ Cuando estabilidad < 20% → iniciar colapso
- [x] ✅ Cambiar estado a COLLAPSING
- [x] ✅ Timer de 1 segundo antes de game over
- [x] ✅ Permitir "salvadas" (si player estabiliza a tiempo)
- [x] ✅ Probar mecánica de colapso

**Criterio de aceptación**: Torre colapsa cuando es muy inestable ✅

---

### 2.5 Animación de Caída
- [x] ✅ Cuando colapsa → piezas caen con gravedad
- [x] ✅ Aplicar velocidad Y descendente a piezas
- [x] ✅ Rotación aleatoria durante caída
- [x] ✅ Eliminar piezas que salen del canvas
- [x] ✅ Probar animación

**Criterio de aceptación**: Piezas caen de forma satisfactoria al colapsar ✅

---

### 2.6 Indicador Visual de Estabilidad
- [x] ✅ Crear barra de estabilidad en UI (CSS)
- [x] ✅ Color cambia según estado (verde/amarillo/naranja/rojo)
- [x] ✅ Animación suave de transición de color
- [x] ✅ Actualizar en tiempo real
- [x] ✅ Probar feedback visual

**Criterio de aceptación**: Barra muestra claramente el estado de estabilidad ✅

---

### 2.7 Ajuste de Balance
- [x] ✅ Playtesting: ¿Es muy fácil/difícil mantener equilibrio?
- [x] ✅ Ajustar umbrales de estabilidad
- [x] ✅ Ajustar sensibilidad del sistema
- [x] ✅ Ajustar velocidades de caída según dificultad
- [x] ✅ Segunda sesión de playtesting

**Criterio de aceptación**: Balance del juego se siente justo y divertido ✅

---

## 🎨 FASE 3: GAME FEEL & POLISH (Semana 3)

**Objetivo**: Pulir experiencia de usuario y añadir juice

### 3.1 Sistema de Puntuación Completo
- [ ] ⬜ Implementar puntos por colocar pieza (+10)
- [ ] ⬜ Implementar bonus de altura (5 pts/unidad)
- [ ] ⬜ Implementar bonus de estabilidad (+50 si >80%)
- [ ] ⬜ Implementar Perfect Landing (+100 si CM centrado)
- [ ] ⬜ Implementar sistema de combos (multiplicador)
- [ ] ⬜ Mostrar puntuación en UI
- [ ] ⬜ Guardar high score en localStorage
- [ ] ⬜ Probar cálculo de puntos

**Criterio de aceptación**: Sistema de puntos funciona según design doc

---

### 3.2 Progresión de Dificultad
- [ ] ⬜ Implementar sistema de niveles
- [ ] ⬜ Cada 5 piezas → velocidad +10%
- [ ] ⬜ Piezas difíciles aparecen más frecuente en niveles altos
- [ ] ⬜ Mostrar nivel actual en UI
- [ ] ⬜ Probar progresión

**Criterio de aceptación**: Juego se vuelve progresivamente más difícil

---

### 3.3 Preview de Siguiente Pieza
- [ ] ⬜ Crear área "Next Piece" en UI
- [ ] ⬜ Generar pieza siguiente al colocar actual
- [ ] ⬜ Renderizar preview en miniatura
- [ ] ⬜ Estilizar con CSS
- [ ] ⬜ Probar visualización

**Criterio de aceptación**: Player puede ver la siguiente pieza

---

### 3.4 Sprites y Arte Final
- [ ] ⬜ Crear sprites SVG de las 4 piezas
- [ ] ⬜ Estilo: figuras de madera planas (según referencias)
- [ ] ⬜ Aplicar paleta de colores del design doc
- [ ] ⬜ Agregar textura de madera sutil
- [ ] ⬜ Reemplazar rectángulos por sprites
- [ ] ⬜ Probar renderizado

**Criterio de aceptación**: Piezas tienen aspecto de acrobatas de madera

---

### 3.5 Efectos Visuales - Partículas
- [ ] ⬜ Crear sistema simple de partículas
- [ ] ⬜ Efecto al colocar pieza (círculos que desaparecen)
- [ ] ⬜ Color según estado (verde si estable, rojo si peligroso)
- [ ] ⬜ Implementar fadeout
- [ ] ⬜ Probar efecto

**Criterio de aceptación**: Partículas aparecen al colocar pieza

---

### 3.6 Efectos Visuales - Camera Shake
- [ ] ⬜ Implementar shake de cámara (canvas)
- [ ] ⬜ Activar al colapsar torre
- [ ] ⬜ Intensidad alta (5-10px offset)
- [ ] ⬜ Duración: 0.5 segundos
- [ ] ⬜ Probar efecto

**Criterio de aceptación**: Cámara tiembla dramáticamente al colapsar

---

### 3.7 Efectos Visuales - Trail
- [ ] ⬜ Crear trail de movimiento (opcional)
- [ ] ⬜ Ghosting de pieza en movimiento
- [ ] ⬜ Fade alpha de copias anteriores
- [ ] ⬜ Solo visible durante movimiento rápido
- [ ] ⬜ Probar efecto

**Criterio de aceptación**: Trail sutil mejora sensación de movimiento

---

### 3.8 UI Completa
- [ ] ⬜ Diseñar layout final en Figma/papel
- [ ] ⬜ Implementar con CSS Grid/Flexbox
- [ ] ⬜ Sección de score con tipografía clara
- [ ] ⬜ Medidor de altura de torre
- [ ] ⬜ High score destacado
- [ ] ⬜ Controles en footer
- [ ] ⬜ Responsive (opcional)
- [ ] ⬜ Probar en diferentes resoluciones

**Criterio de aceptación**: UI es clara, legible y atractiva

---

### 3.9 Menú de Inicio
- [ ] ⬜ Crear pantalla de inicio (estado MENU)
- [ ] ⬜ Título del juego con estilo
- [ ] ⬜ Botón "Play" / "Presiona ESPACIO"
- [ ] ⬜ Mostrar high score
- [ ] ⬜ Opción de controles/instrucciones
- [ ] ⬜ Transición suave a juego
- [ ] ⬜ Probar navegación

**Criterio de aceptación**: Menú de inicio funcional y atractivo

---

### 3.10 Pantalla de Game Over
- [ ] ⬜ Crear overlay de game over
- [ ] ⬜ Mostrar score final
- [ ] ⬜ Mostrar altura máxima alcanzada
- [ ] ⬜ Indicar si es nuevo high score
- [ ] ⬜ Stats: piezas colocadas, tiempo jugado
- [ ] ⬜ Botones: Reiniciar (R) / Menú (M)
- [ ] ⬜ Animación de entrada
- [ ] ⬜ Probar flujo completo

**Criterio de aceptación**: Game over muestra stats relevantes

---

### 3.11 Testing Final y Ajustes
- [ ] ⬜ Playtest completo (inicio → game over)
- [ ] ⬜ Ajustar valores basado en feedback
- [ ] ⬜ Corregir bugs encontrados
- [ ] ⬜ Optimizar performance
- [ ] ⬜ Probar en diferentes navegadores
- [ ] ⬜ Session de playtesting externa (3-5 personas)
- [ ] ⬜ Incorporar feedback crítico

**Criterio de aceptación**: Juego pulido, sin bugs críticos, divertido

---

## 🚀 FASE 4: FEATURES AVANZADAS (Opcional)

**Objetivo**: Expandir el juego con features premium

### 4.1 Integración de Matter.js
- [ ] ⬜ Instalar/incluir Matter.js
- [ ] ⬜ Reemplazar físicas simples con engine
- [ ] ⬜ Configurar bodies con propiedades realistas
- [ ] ⬜ Ajustar gravedad y fricción
- [ ] ⬜ Mantener controles manuales
- [ ] ⬜ Probar físicas realistas

**Criterio de aceptación**: Físicas se sienten más realistas

---

### 4.2 Sistema de Audio
- [ ] ⬜ Encontrar/crear SFX (place, collapse, perfect)
- [ ] ⬜ Implementar clase AudioManager
- [ ] ⬜ Reproducir sonidos en eventos clave
- [ ] ⬜ Control de volumen en settings
- [ ] ⬜ Agregar música de fondo (loop)
- [ ] ⬜ Botón mute/unmute
- [ ] ⬜ Probar audio

**Criterio de aceptación**: Audio mejora la experiencia sin ser molesto

---

### 4.3 Modo Contrarreloj
- [ ] ⬜ Crear modo "Time Attack"
- [ ] ⬜ Timer de 2 minutos
- [ ] ⬜ Objetivo: máxima altura en tiempo límite
- [ ] ⬜ Leaderboard separado
- [ ] ⬜ UI de timer
- [ ] ⬜ Probar modo

**Criterio de aceptación**: Modo alternativo jugable y desafiante

---

### 4.4 Sistema de Logros
- [ ] ⬜ Definir 10-15 logros
- [ ] ⬜ Ejemplos: "Primera Torre", "Altura 50", "10 Perfect Landings"
- [ ] ⬜ Implementar tracking
- [ ] ⬜ Notificación al desbloquear
- [ ] ⬜ Pantalla de logros
- [ ] ⬜ Guardar en localStorage
- [ ] ⬜ Probar desbloqueo

**Criterio de aceptación**: Logros aumentan rejugabilidad

---

### 4.5 Leaderboard Local
- [ ] ⬜ Sistema de top 10 scores
- [ ] ⬜ Guardar en localStorage
- [ ] ⬜ Input de nombre del jugador
- [ ] ⬜ Pantalla de leaderboard
- [ ] ⬜ Ordenar por score
- [ ] ⬜ Highlight del score actual
- [ ] ⬜ Probar persistencia

**Criterio de aceptación**: Top 10 se guarda entre sesiones

---

### 4.6 Piezas Adicionales
- [ ] ⬜ Diseñar sprite "Dúo" (2 personas)
- [ ] ⬜ Diseñar sprite "Trío Pirámide" (3 personas)
- [ ] ⬜ Implementar lógica de piezas compuestas
- [ ] ⬜ Ajustar centro de masa
- [ ] ⬜ Balancear dificultad
- [ ] ⬜ Agregar a rotation pool de niveles altos
- [ ] ⬜ Probar nuevas piezas

**Criterio de aceptación**: Nuevas piezas añaden variedad

---

### 4.7 Responsive Design (Mobile)
- [ ] ⬜ Detectar dispositivo touch
- [ ] ⬜ Implementar controles táctiles
- [ ] ⬜ Swipe para mover
- [ ] ⬜ Tap para rotar
- [ ] ⬜ Doble tap para drop
- [ ] ⬜ Ajustar canvas a pantalla
- [ ] ⬜ Probar en móvil

**Criterio de aceptación**: Juego jugable en mobile

---

### 4.8 Polish Final y Publicación
- [ ] ⬜ Crear favicon
- [ ] ⬜ Meta tags para redes sociales
- [ ] ⬜ Screenshot para preview
- [ ] ⬜ Escribir descripción para itch.io
- [ ] ⬜ Testing final completo
- [ ] ⬜ Deploy a GitHub Pages / itch.io
- [ ] ⬜ Compartir con comunidad

**Criterio de aceptación**: Juego publicado y accesible

---

## 📊 Tracking y Métricas

### Velocidad de Desarrollo
| Fase | Tareas Totales | Completadas | Tiempo Real | Desviación |
|------|----------------|-------------|-------------|------------|
| Fase 1 | 10 | 10 | 1 día | -6 días |
| Fase 2 | 7 | 7 | 1 día | -6 días |
| Fase 3 | 11 | 0 | - | - |
| Fase 4 | 8 | 0 | - | - |
| **TOTAL** | **36** | **17** | **1 día** | - |

---

## 🐛 Bug Tracker

### Bugs Conocidos
*Ninguno por ahora - actualizar durante desarrollo*

| ID | Descripción | Severidad | Estado | Asignado |
|----|-------------|-----------|--------|----------|
| - | - | - | - | - |

---

## 💡 Ideas para Iteraciones Futuras

### Backlog de Features
- [ ] Modo multiplayer local (2 jugadores, torres separadas)
- [ ] Power-ups (slow time, ghost piece, stability boost)
- [ ] Temas visuales alternativos (metal, plástico, neón)
- [ ] Modo zen (sin game over, práctica)
- [ ] Replay system (guardar mejores jugadas)
- [ ] Integración con backend (leaderboard global)
- [ ] Torneos/desafíos diarios
- [ ] Compartir en redes sociales

---

## 📚 Recursos y Referencias

### Tutoriales Útiles
- [HTML5 Canvas Game Tutorial](https://developer.mozilla.org/en-US/docs/Games/Tutorials/2D_Breakout_game_pure_JavaScript)
- [JavaScript Game Loop](https://spicyyoghurt.com/tutorials/html5-javascript-game-development/create-a-smooth-canvas-animation)
- [Matter.js Documentation](https://brm.io/matter-js/)

### Herramientas
- **Editor de código**: VSCode
- **Sprites**: Inkscape / Figma
- **Testing**: Chrome DevTools
- **Deploy**: GitHub Pages / itch.io

---

## 📝 Notas de Desarrollo

### Decisiones de Diseño
- **Por qué no usar grid rígido**: Queremos físicas realistas, no Tetris tradicional
- **Por qué físicas simples primero**: Validar core loop antes de complejidad
- **Por qué 4 piezas en MVP**: Balance entre variedad y scope manejable

### Lecciones Aprendidas
*Actualizar después de cada fase*

---

## ✅ Checklist de Entrega

### MVP (Fase 1) ✓
- [x] ✅ Juego inicia sin errores
- [x] ✅ Piezas caen y se pueden controlar
- [x] ✅ Colisiones funcionan
- [x] ✅ Game over funcional
- [x] ✅ Reinicio funcional
- [x] ✅ 60 FPS consistente

### Release 1.0 (Fase 1-3) 🔄 En Progreso
- [x] ✅ Físicas de equilibrio implementadas
- [x] ✅ UI completa y pulida
- [ ] ⬜ Sprites finales
- [ ] ⬜ Efectos visuales
- [x] ✅ Sistema de puntuación
- [x] ✅ Menú y game over
- [ ] ⬜ Testeado por usuarios externos
- [ ] ⬜ Sin bugs críticos

---

*Documento de tareas - Person Tris v1.0*  
*Última actualización: 28 de Julio, 2026*
