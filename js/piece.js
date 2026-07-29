// Piece definitions and class

// Piece types based on wooden acrobat figures
const PIECE_TYPES = {
    VERTICAL: {
        name: 'VERTICAL',
        width: 20,
        height: 60,
        color: '#D4A574',
        stability: 2 // Medium stability
    },
    HORIZONTAL: {
        name: 'HORIZONTAL',
        width: 60,
        height: 20,
        color: '#B8956A',
        stability: 3 // High stability
    },
    CROUCH: {
        name: 'CROUCH',
        width: 40,
        height: 30,
        color: '#8B6F47',
        stability: 4 // Very high stability
    },
    DIAGONAL: {
        name: 'DIAGONAL',
        width: 40,
        height: 40,
        color: '#A68B5B',
        stability: 1 // Low stability
    }
};

class Piece {
    constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = type.width;
        this.height = type.height;
        this.color = type.color;
        this.stability = type.stability;
        this.rotation = 0; // 0, 90, 180, 270
        this.velocityY = 0;
        this.isActive = true; // True when falling, false when placed
    }
    
    // Rotate piece 90 degrees
    rotate() {
        // Swap width and height
        [this.width, this.height] = [this.height, this.width];
        this.rotation = (this.rotation + 90) % 360;
    }
    
    // Move piece horizontally
    moveLeft(canvas) {
        this.x = Math.max(0, this.x - 5);
    }
    
    moveRight(canvas) {
        this.x = Math.min(canvas.width - this.width, this.x + 5);
    }
    
    // Update piece position
    update(deltaTime, fallSpeed, canvas) {
        if (this.isActive) {
            this.y += fallSpeed * deltaTime;
            
            // Ensure piece doesn't go out of bounds horizontally
            this.x = Utils.clamp(this.x, 0, canvas.width - this.width);
        }
    }
    
    // Check if piece collides with ground
    collidesWithGround(canvas) {
        return this.y + this.height >= canvas.height;
    }
    
    // Check if piece collides with another piece
    collidesWithPiece(otherPiece) {
        if (!otherPiece || otherPiece.isActive) return false;
        
        return Utils.checkCollision(
            { x: this.x, y: this.y, width: this.width, height: this.height },
            { x: otherPiece.x, y: otherPiece.y, width: otherPiece.width, height: otherPiece.height }
        );
    }
    
    // Get center of mass (simplified - center of rectangle)
    getCenterOfMass() {
        return {
            x: this.x + this.width / 2,
            y: this.y + this.height / 2
        };
    }
    
    // Get bounds for collision detection
    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height,
            left: this.x,
            right: this.x + this.width,
            top: this.y,
            bottom: this.y + this.height
        };
    }
    
    // Draw the piece as a wooden acrobat figure
    draw(ctx) {
        ctx.save();
        
        // Draw shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.drawFigureShape(ctx, this.x + 3, this.y + 3, true);
        
        // Draw main figure
        ctx.fillStyle = this.color;
        ctx.strokeStyle = '#6B5638';
        ctx.lineWidth = 2;
        this.drawFigureShape(ctx, this.x, this.y, false);
        
        // If active (falling), draw highlight
        if (this.isActive) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.lineWidth = 2;
            this.drawFigureShape(ctx, this.x, this.y, false, true);
        }
        
        ctx.restore();
    }
    
    // Draw the human figure shape based on piece type
    drawFigureShape(ctx, x, y, shadowOnly, highlightOnly) {
        const centerX = x + this.width / 2;
        const scale = Math.min(this.width, this.height) / 60; // Scale factor
        
        ctx.beginPath();
        
        switch(this.type.name) {
            case 'VERTICAL': // Y shape - arms up
                this.drawVerticalFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly);
                break;
            case 'HORIZONTAL': // — shape - arms extended sideways
                this.drawHorizontalFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly);
                break;
            case 'CROUCH': // ⌒ shape - crouching
                this.drawCrouchFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly);
                break;
            case 'DIAGONAL': // / shape - jumping/leaning
                this.drawDiagonalFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly);
                break;
        }
        
        if (!highlightOnly) {
            ctx.fill();
        }
        if (!shadowOnly) {
            ctx.stroke();
        }
    }
    
    // Vertical figure: arms raised up (Y pose)
    drawVerticalFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly) {
        // Head
        const headRadius = 4 * scale;
        const headY = y + 8 * scale;
        ctx.arc(centerX, headY, headRadius, 0, Math.PI * 2);
        ctx.closePath();
        
        if (!shadowOnly && !highlightOnly) {
            ctx.fill();
            ctx.stroke();
        }
        
        ctx.beginPath();
        // Body (torso)
        const bodyTop = headY + headRadius;
        const bodyBottom = y + 35 * scale;
        ctx.moveTo(centerX - 3 * scale, bodyTop);
        ctx.lineTo(centerX - 3 * scale, bodyBottom);
        ctx.lineTo(centerX + 3 * scale, bodyBottom);
        ctx.lineTo(centerX + 3 * scale, bodyTop);
        ctx.closePath();
        
        // Left arm (up and to the left)
        ctx.moveTo(centerX - 3 * scale, bodyTop + 2 * scale);
        ctx.lineTo(centerX - 8 * scale, y + 5 * scale);
        ctx.lineTo(centerX - 6 * scale, y + 4 * scale);
        ctx.lineTo(centerX - 1 * scale, bodyTop + 2 * scale);
        ctx.closePath();
        
        // Right arm (up and to the right)
        ctx.moveTo(centerX + 3 * scale, bodyTop + 2 * scale);
        ctx.lineTo(centerX + 8 * scale, y + 5 * scale);
        ctx.lineTo(centerX + 6 * scale, y + 4 * scale);
        ctx.lineTo(centerX + 1 * scale, bodyTop + 2 * scale);
        ctx.closePath();
        
        // Left leg
        ctx.moveTo(centerX - 3 * scale, bodyBottom);
        ctx.lineTo(centerX - 5 * scale, y + this.height - 5 * scale);
        ctx.lineTo(centerX - 3 * scale, y + this.height - 5 * scale);
        ctx.lineTo(centerX - 1 * scale, bodyBottom);
        ctx.closePath();
        
        // Right leg
        ctx.moveTo(centerX + 3 * scale, bodyBottom);
        ctx.lineTo(centerX + 5 * scale, y + this.height - 5 * scale);
        ctx.lineTo(centerX + 3 * scale, y + this.height - 5 * scale);
        ctx.lineTo(centerX + 1 * scale, bodyBottom);
        ctx.closePath();
    }
    
    // Horizontal figure: arms extended sideways (— pose)
    drawHorizontalFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly) {
        const headRadius = 4 * scale;
        const headY = y + 8 * scale;
        
        // Head
        ctx.arc(centerX, headY, headRadius, 0, Math.PI * 2);
        ctx.closePath();
        
        if (!shadowOnly && !highlightOnly) {
            ctx.fill();
            ctx.stroke();
        }
        
        ctx.beginPath();
        // Body
        const bodyTop = headY + headRadius;
        const bodyBottom = y + 18 * scale;
        ctx.moveTo(centerX - 2 * scale, bodyTop);
        ctx.lineTo(centerX - 2 * scale, bodyBottom);
        ctx.lineTo(centerX + 2 * scale, bodyBottom);
        ctx.lineTo(centerX + 2 * scale, bodyTop);
        ctx.closePath();
        
        // Left arm extended
        ctx.moveTo(centerX - 2 * scale, bodyTop + 2 * scale);
        ctx.lineTo(x + 5 * scale, bodyTop + 3 * scale);
        ctx.lineTo(x + 5 * scale, bodyTop + 5 * scale);
        ctx.lineTo(centerX - 2 * scale, bodyTop + 6 * scale);
        ctx.closePath();
        
        // Right arm extended
        ctx.moveTo(centerX + 2 * scale, bodyTop + 2 * scale);
        ctx.lineTo(x + this.width - 5 * scale, bodyTop + 3 * scale);
        ctx.lineTo(x + this.width - 5 * scale, bodyTop + 5 * scale);
        ctx.lineTo(centerX + 2 * scale, bodyTop + 6 * scale);
        ctx.closePath();
    }
    
    // Crouch figure: crouching pose (⌒ pose)
    drawCrouchFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly) {
        const headRadius = 4 * scale;
        const headY = y + 8 * scale;
        
        // Head
        ctx.arc(centerX, headY, headRadius, 0, Math.PI * 2);
        ctx.closePath();
        
        if (!shadowOnly && !highlightOnly) {
            ctx.fill();
            ctx.stroke();
        }
        
        ctx.beginPath();
        // Body (bent forward)
        const bodyTop = headY + headRadius;
        const bodyMid = y + 20 * scale;
        ctx.moveTo(centerX - 3 * scale, bodyTop);
        ctx.lineTo(centerX - 5 * scale, bodyMid);
        ctx.lineTo(centerX + 5 * scale, bodyMid);
        ctx.lineTo(centerX + 3 * scale, bodyTop);
        ctx.closePath();
        
        // Arms (down towards ground)
        ctx.moveTo(centerX - 5 * scale, bodyMid - 3 * scale);
        ctx.lineTo(centerX - 10 * scale, y + this.height - 3 * scale);
        ctx.lineTo(centerX - 8 * scale, y + this.height - 3 * scale);
        ctx.lineTo(centerX - 3 * scale, bodyMid - 3 * scale);
        ctx.closePath();
        
        ctx.moveTo(centerX + 5 * scale, bodyMid - 3 * scale);
        ctx.lineTo(centerX + 10 * scale, y + this.height - 3 * scale);
        ctx.lineTo(centerX + 8 * scale, y + this.height - 3 * scale);
        ctx.lineTo(centerX + 3 * scale, bodyMid - 3 * scale);
        ctx.closePath();
        
        // Legs (bent)
        ctx.moveTo(centerX - 5 * scale, bodyMid);
        ctx.lineTo(centerX - 7 * scale, y + this.height - 2 * scale);
        ctx.lineTo(centerX - 5 * scale, y + this.height - 2 * scale);
        ctx.lineTo(centerX - 3 * scale, bodyMid);
        ctx.closePath();
        
        ctx.moveTo(centerX + 5 * scale, bodyMid);
        ctx.lineTo(centerX + 7 * scale, y + this.height - 2 * scale);
        ctx.lineTo(centerX + 5 * scale, y + this.height - 2 * scale);
        ctx.lineTo(centerX + 3 * scale, bodyMid);
        ctx.closePath();
    }
    
    // Diagonal figure: jumping/leaning pose (/ pose)
    drawDiagonalFigure(ctx, centerX, y, scale, shadowOnly, highlightOnly) {
        const headRadius = 4 * scale;
        const headX = centerX + 8 * scale;
        const headY = y + 8 * scale;
        
        // Head (offset to create diagonal effect)
        ctx.arc(headX, headY, headRadius, 0, Math.PI * 2);
        ctx.closePath();
        
        if (!shadowOnly && !highlightOnly) {
            ctx.fill();
            ctx.stroke();
        }
        
        ctx.beginPath();
        // Body (diagonal)
        const bodyTop = headY + headRadius;
        const bodyBottomX = centerX - 5 * scale;
        const bodyBottomY = y + this.height - 10 * scale;
        
        ctx.moveTo(headX - 2 * scale, bodyTop);
        ctx.lineTo(bodyBottomX - 2 * scale, bodyBottomY);
        ctx.lineTo(bodyBottomX + 2 * scale, bodyBottomY);
        ctx.lineTo(headX + 2 * scale, bodyTop);
        ctx.closePath();
        
        // Arms (one up, one down for dynamic pose)
        ctx.moveTo(headX + 2 * scale, bodyTop + 3 * scale);
        ctx.lineTo(centerX + 12 * scale, y + 15 * scale);
        ctx.lineTo(centerX + 10 * scale, y + 16 * scale);
        ctx.lineTo(headX, bodyTop + 4 * scale);
        ctx.closePath();
        
        ctx.moveTo(bodyBottomX, bodyBottomY - 3 * scale);
        ctx.lineTo(centerX - 10 * scale, y + this.height - 8 * scale);
        ctx.lineTo(centerX - 8 * scale, y + this.height - 7 * scale);
        ctx.lineTo(bodyBottomX + 2 * scale, bodyBottomY - 2 * scale);
        ctx.closePath();
        
        // Legs (spread for jumping pose)
        ctx.moveTo(bodyBottomX - 2 * scale, bodyBottomY);
        ctx.lineTo(centerX - 12 * scale, y + this.height - 2 * scale);
        ctx.lineTo(centerX - 10 * scale, y + this.height - 2 * scale);
        ctx.lineTo(bodyBottomX, bodyBottomY);
        ctx.closePath();
        
        ctx.moveTo(bodyBottomX + 2 * scale, bodyBottomY);
        ctx.lineTo(centerX - 2 * scale, y + this.height - 2 * scale);
        ctx.lineTo(centerX, y + this.height - 2 * scale);
        ctx.lineTo(bodyBottomX + 4 * scale, bodyBottomY);
        ctx.closePath();
    }
}

// Factory function to create random piece
function createRandomPiece(canvas) {
    const types = Object.values(PIECE_TYPES);
    const type = Utils.randomFromArray(types);
    
    // Start at top center
    const x = (canvas.width - type.width) / 2;
    const y = -type.height; // Start above canvas
    
    return new Piece(type, x, y);
}
