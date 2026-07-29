// Renderer for drawing game elements

class Renderer {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.shakeOffset = { x: 0, y: 0 };
    }
    
    // Clear the canvas
    clear() {
        this.ctx.fillStyle = '#E8E8E8';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    // Apply camera shake effect
    applyShake(intensity) {
        if (intensity > 0) {
            this.shakeOffset.x = (Math.random() - 0.5) * intensity * 2;
            this.shakeOffset.y = (Math.random() - 0.5) * intensity * 2;
        } else {
            this.shakeOffset.x = 0;
            this.shakeOffset.y = 0;
        }
        
        this.ctx.setTransform(1, 0, 0, 1, this.shakeOffset.x, this.shakeOffset.y);
    }
    
    // Reset camera transform
    resetTransform() {
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    
    // Draw all pieces
    drawPieces(pieces) {
        pieces.forEach(piece => {
            piece.draw(this.ctx);
        });
    }
    
    // Draw center of mass indicator (for debugging)
    drawCenterOfMass(cm, visible = false) {
        if (!visible) return;
        
        this.ctx.save();
        
        // Draw crosshair
        this.ctx.strokeStyle = '#FF0000';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(cm.x - 10, cm.y);
        this.ctx.lineTo(cm.x + 10, cm.y);
        this.ctx.moveTo(cm.x, cm.y - 10);
        this.ctx.lineTo(cm.x, cm.y + 10);
        this.ctx.stroke();
        
        // Draw circle
        this.ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
        this.ctx.beginPath();
        this.ctx.arc(cm.x, cm.y, 5, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    // Draw stability indicator on canvas
    drawStabilityBar(stability) {
        const barWidth = 200;
        const barHeight = 20;
        const x = (this.canvas.width - barWidth) / 2;
        const y = 20;
        
        this.ctx.save();
        
        // Background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x - 2, y - 2, barWidth + 4, barHeight + 4);
        
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.fillRect(x, y, barWidth, barHeight);
        
        // Stability fill
        const fillWidth = (stability / 100) * barWidth;
        const color = Physics.getStabilityColor(stability);
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, fillWidth, barHeight);
        
        // Border
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, barWidth, barHeight);
        
        // Text
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`Estabilidad: ${Math.floor(stability)}%`, this.canvas.width / 2, y + 35);
        
        this.ctx.restore();
    }
    
    // Draw ghost/guide for piece placement
    drawGhost(piece, ghostY) {
        if (!piece || !piece.isActive) return;
        
        this.ctx.save();
        this.ctx.globalAlpha = 0.3;
        
        const ghostPiece = {
            x: piece.x,
            y: ghostY,
            width: piece.width,
            height: piece.height,
            color: piece.color
        };
        
        this.ctx.fillStyle = ghostPiece.color;
        this.ctx.fillRect(ghostPiece.x, ghostPiece.y, ghostPiece.width, ghostPiece.height);
        
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        this.ctx.strokeRect(ghostPiece.x, ghostPiece.y, ghostPiece.width, ghostPiece.height);
        
        this.ctx.restore();
    }
    
    // Draw game over overlay on canvas
    drawGameOverOverlay() {
        this.ctx.save();
        
        // Darken background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.restore();
    }
    
    // Draw pause overlay
    drawPauseOverlay() {
        this.ctx.save();
        
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 48px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('PAUSA', this.canvas.width / 2, this.canvas.height / 2);
        
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Presiona P para continuar', this.canvas.width / 2, this.canvas.height / 2 + 50);
        
        this.ctx.restore();
    }
}
