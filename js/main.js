// Main entry point and game loop

class PersonTris {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.debugInfo = document.getElementById('debugInfo');
        
        // Game instance
        this.game = new Game(this.canvas, this.ctx);
        
        // Timing
        this.lastTime = 0;
        this.fps = 0;
        this.frameCount = 0;
        this.fpsUpdateTime = 0;
        
        // Start game loop
        this.start();
    }
    
    start() {
        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }
    
    gameLoop(timestamp) {
        // Calculate delta time in seconds
        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        
        // Update FPS counter
        this.updateFPS(deltaTime);
        
        // Update game
        this.game.update(deltaTime);
        
        // Render game
        this.game.render();
        
        // Update debug info
        this.updateDebugInfo();
        
        // Continue loop
        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }
    
    updateFPS(deltaTime) {
        this.frameCount++;
        this.fpsUpdateTime += deltaTime;
        
        if (this.fpsUpdateTime >= 1.0) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.fpsUpdateTime = 0;
        }
    }
    
    updateDebugInfo() {
        const info = [
            `FPS: ${this.fps}`,
            `Estado: ${this.game.state}`,
            `Piezas: ${this.game.pieces.length}`,
            `Estabilidad: ${Math.floor(this.game.stability)}%`
        ];
        
        this.debugInfo.textContent = info.join(' | ');
    }
}

// Initialize game when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    new PersonTris();
});
