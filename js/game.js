// Main game logic and state management

const GAME_STATES = {
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAME_OVER: 'GAME_OVER'
};

class Game {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.renderer = new Renderer(canvas, ctx);
        this.input = new InputHandler();
        
        // Game state
        this.state = GAME_STATES.PLAYING;
        this.pieces = [];
        this.activePiece = null;
        this.score = 0;
        this.piecesPlaced = 0;
        this.highScore = Utils.loadFromStorage('personTrisHighScore', 0);
        
        // Physics
        this.baseFallSpeed = 60; // pixels per second
        this.fallSpeed = this.baseFallSpeed;
        this.softDropMultiplier = 3;
        this.stability = 100;
        this.shakeIntensity = 0;
        
        // Timing
        this.moveDelay = 0.05; // seconds between horizontal moves
        this.moveTimer = 0;
        
        // Spawn first piece
        this.spawnNewPiece();
    }
    
    // Spawn a new piece at the top
    spawnNewPiece() {
        this.activePiece = createRandomPiece(this.canvas);
        this.pieces.push(this.activePiece);
        
        // Check if new piece immediately collides (game over)
        if (this.checkCollisionWithPlacedPieces(this.activePiece)) {
            this.gameOver();
        }
    }
    
    // Update game state
    update(deltaTime) {
        if (this.state !== GAME_STATES.PLAYING) return;
        
        // Handle input
        this.handleInput(deltaTime);
        
        // Update active piece
        if (this.activePiece) {
            // Calculate fall speed (soft drop increases speed)
            const currentFallSpeed = this.input.isSoftDropping() 
                ? this.fallSpeed * this.softDropMultiplier 
                : this.fallSpeed;
            
            this.activePiece.update(deltaTime, currentFallSpeed, this.canvas);
            
            // Check for collisions
            if (this.checkActivePieceCollision()) {
                this.placePiece();
            }
        }
        
        // Update physics
        this.updatePhysics();
        
        // Increase difficulty over time
        this.updateDifficulty();
    }
    
    // Handle player input
    handleInput(deltaTime) {
        if (!this.activePiece) return;
        
        // Horizontal movement (with delay for better control)
        this.moveTimer += deltaTime;
        if (this.moveTimer >= this.moveDelay) {
            const horizontal = this.input.getHorizontalInput();
            if (horizontal < 0) {
                this.activePiece.moveLeft(this.canvas);
            } else if (horizontal > 0) {
                this.activePiece.moveRight(this.canvas);
            }
            
            if (horizontal !== 0) {
                this.moveTimer = 0;
            }
        }
        
        // Rotation
        if (this.input.isRotatePressed()) {
            const oldWidth = this.activePiece.width;
            const oldHeight = this.activePiece.height;
            
            this.activePiece.rotate();
            
            // Check if rotation causes collision - if so, undo it
            if (this.activePiece.x + this.activePiece.width > this.canvas.width ||
                this.checkCollisionWithPlacedPieces(this.activePiece)) {
                // Undo rotation
                this.activePiece.width = oldWidth;
                this.activePiece.height = oldHeight;
                this.activePiece.rotation = (this.activePiece.rotation - 90 + 360) % 360;
            }
        }
        
        // Hard drop
        if (this.input.isHardDropPressed()) {
            this.hardDrop();
        }
        
        // Pause
        if (this.input.isPausePressed()) {
            this.togglePause();
        }
        
        // Restart (if game over)
        if (this.state === GAME_STATES.GAME_OVER && this.input.isRestartPressed()) {
            this.restart();
        }
        
        // Clear pressed keys
        this.input.clearPressedKeys();
    }
    
    // Hard drop - instantly place piece
    hardDrop() {
        if (!this.activePiece) return;
        
        // Move piece down until collision
        while (!this.checkActivePieceCollision()) {
            this.activePiece.y += 5;
        }
        
        this.placePiece();
    }
    
    // Check if active piece collides with ground or other pieces
    checkActivePieceCollision() {
        if (!this.activePiece) return false;
        
        // Check ground collision
        if (this.activePiece.collidesWithGround(this.canvas)) {
            return true;
        }
        
        // Check collision with placed pieces
        return this.checkCollisionWithPlacedPieces(this.activePiece);
    }
    
    // Check if a piece collides with any placed pieces
    checkCollisionWithPlacedPieces(piece) {
        return this.pieces.some(p => 
            !p.isActive && p !== piece && piece.collidesWithPiece(p)
        );
    }
    
    // Place active piece
    placePiece() {
        if (!this.activePiece) return;
        
        this.activePiece.isActive = false;
        this.piecesPlaced++;
        
        // Add score
        this.addScore(10);
        
        // Spawn new piece
        this.activePiece = null;
        setTimeout(() => {
            if (this.state === GAME_STATES.PLAYING) {
                this.spawnNewPiece();
            }
        }, 200); // Small delay before next piece
    }
    
    // Update physics (stability calculation)
    updatePhysics() {
        const placedPieces = this.pieces.filter(p => !p.isActive);
        
        if (placedPieces.length > 0) {
            this.stability = Physics.calculateStability(placedPieces, this.canvas);
            this.shakeIntensity = Physics.getShakeIntensity(this.stability);
            
            // Check for collapse
            if (this.stability < 20) {
                this.gameOver();
            }
        } else {
            this.stability = 100;
            this.shakeIntensity = 0;
        }
    }
    
    // Update difficulty based on progress
    updateDifficulty() {
        // Increase fall speed every 5 pieces
        const level = Math.floor(this.piecesPlaced / 5);
        this.fallSpeed = this.baseFallSpeed * (1 + level * 0.1);
    }
    
    // Add score and update high score
    addScore(points) {
        this.score += points;
        
        // Add height bonus
        const height = Physics.getTowerHeight(this.pieces, this.canvas);
        const heightBonus = Math.floor(height / 10) * 5;
        this.score += heightBonus;
        
        if (this.score > this.highScore) {
            this.highScore = this.score;
            Utils.saveToStorage('personTrisHighScore', this.highScore);
        }
    }
    
    // Toggle pause
    togglePause() {
        if (this.state === GAME_STATES.PLAYING) {
            this.state = GAME_STATES.PAUSED;
        } else if (this.state === GAME_STATES.PAUSED) {
            this.state = GAME_STATES.PLAYING;
        }
    }
    
    // Game over
    gameOver() {
        this.state = GAME_STATES.GAME_OVER;
        
        // Show game over screen
        document.getElementById('gameOverScreen').classList.remove('hidden');
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalHeight').textContent = 
            Physics.getTowerHeight(this.pieces, this.canvas);
    }
    
    // Restart game
    restart() {
        this.state = GAME_STATES.PLAYING;
        this.pieces = [];
        this.activePiece = null;
        this.score = 0;
        this.piecesPlaced = 0;
        this.fallSpeed = this.baseFallSpeed;
        this.stability = 100;
        this.shakeIntensity = 0;
        
        // Hide game over screen
        document.getElementById('gameOverScreen').classList.add('hidden');
        
        // Spawn first piece
        this.spawnNewPiece();
    }
    
    // Render game
    render() {
        // Clear canvas
        this.renderer.clear();
        
        // Apply shake effect
        this.renderer.applyShake(this.shakeIntensity);
        
        // Draw all pieces
        this.renderer.drawPieces(this.pieces);
        
        // Draw center of mass (debug)
        const placedPieces = this.pieces.filter(p => !p.isActive);
        if (placedPieces.length > 0) {
            const cm = Physics.calculateTowerCenterOfMass(placedPieces);
            this.renderer.drawCenterOfMass(cm, false); // Set to true to show CM
        }
        
        // Reset transform
        this.renderer.resetTransform();
        
        // Draw stability bar
        if (placedPieces.length > 0) {
            this.renderer.drawStabilityBar(this.stability);
        }
        
        // Draw pause overlay
        if (this.state === GAME_STATES.PAUSED) {
            this.renderer.drawPauseOverlay();
        }
        
        // Draw game over overlay
        if (this.state === GAME_STATES.GAME_OVER) {
            this.renderer.drawGameOverOverlay();
        }
        
        // Update UI
        this.updateUI();
    }
    
    // Update UI elements
    updateUI() {
        document.getElementById('score').textContent = Utils.formatNumber(this.score);
        document.getElementById('pieces').textContent = this.piecesPlaced;
        document.getElementById('highScore').textContent = Utils.formatNumber(this.highScore);
        
        const height = Physics.getTowerHeight(this.pieces, this.canvas);
        document.getElementById('height').textContent = height;
    }
}
