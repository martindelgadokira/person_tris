# Informe de Análisis - Person Tris

**Fecha**: 28 de Julio, 2026  
**Analista**: Kiro AI  
**Estado**: Análisis completado ✅

---

## 1. Resumen Ejecutivo

**Person Tris** es un juego de stacking 2D innovador que combina la mecánica de "piezas cayendo desde arriba" (popularizada por Tetris) con físicas de equilibrio realistas inspiradas en juguetes tradicionales de acrobatas de madera.

### Concepto Clarificado
Después del análisis y revisión de las referencias visuales, el concepto final es:

> **Juego de apilamiento donde figuras de personas de madera caen desde arriba, y el jugador debe construir la torre más alta posible manteniendo el equilibrio. Sin grid rígido, sin líneas que desaparecen, solo físicas de balance y la tensión de una torre que puede colapsar en cualquier momento.**

---

## 2. Análisis de Referencias Visuales

### Imagen 1: Acrobatas Simples
**Archivo**: `Captura de pantalla 2026-07-28 204152.png`

**Características observadas**:
- Figuras planas de madera con forma humana
- Brazos y piernas extendidos formando "X"
- Proporciones similares (aprox. 1:1)
- Una figura más grande (líder) y dos pequeñas (base)
- Conexiones manuales (se toman de las manos/pies)
- Estilo minimalista, sin detalles faciales
- Color madera natural uniforme

**Aplicación al juego**:
- Perfecto para sprites simples
- Fácil de implementar como SVG o PNG
- Las conexiones sugieren "puntos de apoyo" para físicas

---

### Imagen 2: Torre Compleja
**Archivo**: `il_fullxfull.3430048219_66va.webp`

**Características observadas**:
- Torre piramidal de 4 niveles
- 13-15 figuras interconectadas
- Sistema de encastre tipo puzzle (ranuras y protuberancias)
- Distribución simétrica = estabilidad
- Base amplia, punta estrecha
- Construcción colaborativa (múltiples figuras se apoyan mutuamente)

**Aplicación al juego**:
- Muestra el "ideal" de una torre estable
- Inspiración para sistema de conexiones
- Demuestra importancia de la base amplia
- Sugiere mecánica de "puntos de agarre"

---

## 3. Puntos Fuertes del Diseño

### ✅ Concepto Único
- No existe un juego mainstream con exactamente esta combinación
- Nicho claro: jugadores casuales + fans de physics games
- Atractivo visual nostálgico (juguetes de madera)

### ✅ Mecánica Core Sólida
- Loop claro: caer → colocar → equilibrar → repetir
- Escalabilidad natural de dificultad (más alto = más difícil)
- Objetivo simple de entender ("construir torre alta")

### ✅ Tecnología Apropiada
- HTML5 Canvas es perfecto para 2D
- Vanilla JS suficiente para MVP
- Físicas simples son factibles sin librerías

### ✅ Referencias Visuales Claras
- Las imágenes de recurso definen exactamente el estilo
- Fácil de comunicar a un diseñador/artista
- Estética única y reconocible

---

## 4. Riesgos y Desafíos Identificados

### ⚠️ Riesgo 1: Complejidad de Físicas
**Problema**: Implementar físicas de equilibrio realistas es difícil

**Mitigación**:
- Fase 1: Físicas ultra-simplificadas (solo centro de masa)
- Fase 2: Refinar con pruebas de usuario
- Fase 3 (opcional): Integrar Matter.js si es necesario

**Prioridad**: Media (controlable con desarrollo incremental)

---

### ⚠️ Riesgo 2: Balance de Dificultad
**Problema**: Puede ser demasiado fácil (aburrido) o difícil (frustrante)

**Mitigación**:
- Playtesting frecuente
- Parámetros ajustables (velocidad de caída, sensibilidad de equilibrio)
- Modo tutorial/práctica

**Prioridad**: Alta (crítico para fun factor)

---

### ⚠️ Riesgo 3: Variedad de Gameplay
**Problema**: ¿Se vuelve repetitivo después de 5-10 partidas?

**Mitigación**:
- Sistema de puntuación robusto (récords personales motivan)
- Progresión de dificultad clara
- Fase 4: Modos de juego alternativos, logros

**Prioridad**: Media (no crítico para MVP)

---

### ⚠️ Riesgo 4: Scope Creep
**Problema**: Tentación de agregar features complejas temprano

**Mitigación**:
- Roadmap estricto por fases
- MVP muy enfocado (solo 4 piezas, físicas básicas)
- Agregar features solo después de validar lo básico

**Prioridad**: Alta (amenaza el cronograma)

---

## 5. Recomendaciones Prioritarias

### 🎯 Recomendación #1: MVP Extremadamente Simple
**Qué hacer**:
```
MVP debe tener SOLO:
- 3 tipos de piezas (vertical, horizontal, cuclillas)
- Sistema de estabilidad básico (centro de masa simple)
- Colisiones básicas
- Score simple (altura × 10)
- Game over (si torre cae)
```

**Por qué**: Validar si el core loop es divertido antes de invertir en features avanzadas.

---

### 🎯 Recomendación #2: Prototipo en 1 Semana
**Qué hacer**:
- Día 1-2: Setup + piezas cayendo
- Día 3-4: Colisiones + físicas básicas
- Día 5: Game over + score
- Día 6-7: Polish visual mínimo

**Por qué**: Iterar rápido es clave para juegos. Fallar rápido es mejor que invertir meses en concepto no validado.

---

### 🎯 Recomendación #3: Físicas "Fake but Fun"
**Qué hacer**:
```javascript
// En lugar de física realista compleja:
class SimplifiedPhysics {
  calculateStability(tower) {
    // Solo checkear si centro de masa está sobre base
    const centerOfMass = this.getCenterOfMass(tower);
    const baseWidth = tower.getBaseWidth();
    
    if (centerOfMass.x > base.left && centerOfMass.x < base.right) {
      return 100; // Estable
    } else {
      const offset = Math.abs(centerOfMass.x - base.center);
      return Math.max(0, 100 - offset * 10); // Proporcional al offset
    }
  }
}
```

**Por qué**: Las físicas perfectamente realistas no son necesarias. Lo importante es que se **sienta** justo y predecible.

---

### 🎯 Recomendación #4: Juice Visual Desde el Inicio
**Qué hacer**:
- Shake de cámara cuando pieza cae
- Partículas simples (círculos) cuando pieza aterriza
- Color de pieza cambia según estabilidad (verde → amarillo → rojo)
- Trail de movimiento al rotar pieza

**Por qué**: El "game feel" es crítico. Un juego simple con buen juice es más divertido que uno complejo sin polish.

---

## 6. Validación de Concepto

### ✅ Preguntas Respondidas

| Pregunta | Respuesta | Status |
|----------|-----------|--------|
| ¿Es Tetris con físicas? | No. Es stacking puro sin líneas que desaparecen | ✅ Clarificado |
| ¿Qué estilo visual? | Figuras de madera planas, minimalistas | ✅ Definido |
| ¿Grid o libre? | Libre - físicas determinan posición | ✅ Definido |
| ¿Objetivo principal? | Torre más alta sin colapsar | ✅ Definido |
| ¿Cómo se pierde? | Torre colapsa por inestabilidad | ✅ Definido |

---

## 7. Comparación con Competencia

### Juegos Similares

#### Tricky Towers
- ✅ Similar: Físicas de apilamiento
- ❌ Diferente: Multiplayer, power-ups, piezas de Tetris tradicionales
- **Ventaja de Person Tris**: Single-player enfocado, estética única

#### Stack (Mobile)
- ✅ Similar: Apilamiento vertical, timing
- ❌ Diferente: No hay física, bloques abstractos
- **Ventaja de Person Tris**: Físicas añaden profundidad

#### Jenga (Digital)
- ✅ Similar: Equilibrio y tensión
- ❌ Diferente: Mecánica inversa (quitar vs. agregar)
- **Ventaja de Person Tris**: Más dinámico y rejugable

---

## 8. Métricas de Validación

### Criterios de Éxito para MVP

| Métrica | Target | Método de Medición |
|---------|--------|-------------------|
| Fun en primeros 30s | 👍 (thumbs up) | Observación de playtester |
| Partidas jugadas (session) | ≥ 3 partidas | Analytics |
| "Entiendo el objetivo" | 100% | Encuesta post-juego |
| "Controles se sienten bien" | ≥ 80% | Encuesta |
| Bugs críticos | 0 | Testing |
| FPS | ≥ 60 FPS | Medición técnica |

---

## 9. Próximos Pasos Recomendados

### Inmediato (Esta Semana)
1. ✅ Documento de diseño actualizado → **Completado**
2. ⬜ Setup del proyecto (HTML/CSS/JS)
3. ⬜ Crear sprites básicos de 3 piezas
4. ⬜ Implementar game loop + pieza cayendo

### Corto Plazo (Próxima Semana)
5. ⬜ Sistema de físicas simplificado
6. ⬜ Colisiones + apilamiento
7. ⬜ Game over + reinicio
8. ⬜ **Primera sesión de playtesting**

### Medio Plazo (Semanas 3-4)
9. ⬜ Refinar físicas basado en feedback
10. ⬜ Polish visual (partículas, shake, UI)
11. ⬜ Sistema de puntuación completo
12. ⬜ Segunda sesión de playtesting

---

## 10. Conclusión

### Viabilidad: ⭐⭐⭐⭐☆ (4/5)
El proyecto es **altamente viable** con el approach correcto:
- Concepto único y atractivo
- Tech stack apropiado
- Referencias visuales claras
- Scope manejable para MVP

### Riesgo General: 🟡 Medio
Los principales riesgos (físicas, balance) son **mitigables** con desarrollo incremental y playtesting frecuente.

### Potencial de Éxito: 🟢 Alto
Si el MVP valida que el core loop es divertido, el juego tiene potencial para:
- Portfolio piece sólido
- Expansión con features adicionales
- Publicación en plataformas web (itch.io, etc.)

---

## Recomendación Final

**✅ PROCEDER CON DESARROLLO**

Comenzar con MVP ultra-simple (Fase 1) esta semana. Validar diversión del core loop antes de invertir en features avanzadas.

**Prioridad máxima**: Hacer que apilar 3-4 piezas se sienta satisfactorio. Si eso funciona, el resto es expansión.

---

*Informe generado por Kiro AI - 28 de Julio, 2026*  
*Siguiente revisión recomendada: Después de MVP*
