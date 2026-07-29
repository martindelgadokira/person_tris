// Simple physics system for stability calculation

const Physics = {
    // Calculate center of mass for the entire tower
    calculateTowerCenterOfMass(pieces) {
        if (pieces.length === 0) return { x: 0, y: 0 };
        
        let totalMass = 0;
        let weightedX = 0;
        let weightedY = 0;
        
        pieces.forEach(piece => {
            if (!piece.isActive) {
                // Mass is proportional to volume (width * height)
                const mass = piece.width * piece.height;
                const center = piece.getCenterOfMass();
                
                weightedX += center.x * mass;
                weightedY += center.y * mass;
                totalMass += mass;
            }
        });
        
        if (totalMass === 0) return { x: 0, y: 0 };
        
        return {
            x: weightedX / totalMass,
            y: weightedY / totalMass
        };
    },
    
    // Calculate stability percentage (0-100)
    calculateStability(pieces, canvas) {
        if (pieces.length === 0) return 100;
        
        const placedPieces = pieces.filter(p => !p.isActive);
        if (placedPieces.length === 0) return 100;
        
        // Get the base piece(s) - pieces at the bottom
        const basePieces = this.getBasePieces(placedPieces);
        if (basePieces.length === 0) return 100;
        
        // Calculate base support area
        const baseLeft = Math.min(...basePieces.map(p => p.x));
        const baseRight = Math.max(...basePieces.map(p => p.x + p.width));
        const baseCenter = (baseLeft + baseRight) / 2;
        const baseWidth = baseRight - baseLeft;
        
        // Get center of mass
        const cm = this.calculateTowerCenterOfMass(placedPieces);
        
        // Calculate horizontal distance from CM to base center
        const horizontalDistance = Math.abs(cm.x - baseCenter);
        
        // Stability is 100% if CM is directly over base center
        // Decreases as CM moves away from base center
        const maxStableDistance = baseWidth / 2;
        
        if (horizontalDistance <= maxStableDistance) {
            // Within stable range
            const stability = 100 - (horizontalDistance / maxStableDistance) * 80;
            return Math.max(0, stability);
        } else {
            // Outside stable range - critical
            return Math.max(0, 20 - (horizontalDistance - maxStableDistance) * 2);
        }
    },
    
    // Get pieces that form the base (lowest pieces)
    getBasePieces(pieces) {
        if (pieces.length === 0) return [];
        
        const maxY = Math.max(...pieces.map(p => p.y + p.height));
        const threshold = 10; // Pixels tolerance
        
        return pieces.filter(p => Math.abs((p.y + p.height) - maxY) < threshold);
    },
    
    // Get stability state based on percentage
    getStabilityState(stability) {
        if (stability >= 80) return 'STABLE';
        if (stability >= 50) return 'UNSTABLE';
        if (stability >= 20) return 'DANGER';
        return 'COLLAPSE';
    },
    
    // Get color for stability state
    getStabilityColor(stability) {
        if (stability >= 80) return '#4ECDC4'; // Green
        if (stability >= 50) return '#FFE66D'; // Yellow
        if (stability >= 20) return '#FF9F1C'; // Orange
        return '#FF6B6B'; // Red
    },
    
    // Calculate shake intensity based on stability
    getShakeIntensity(stability) {
        if (stability >= 80) return 0;
        if (stability >= 50) return 1;
        if (stability >= 20) return 3;
        return 5;
    },
    
    // Get tower height (from ground to highest piece)
    getTowerHeight(pieces, canvas) {
        if (pieces.length === 0) return 0;
        
        const placedPieces = pieces.filter(p => !p.isActive);
        if (placedPieces.length === 0) return 0;
        
        const minY = Math.min(...placedPieces.map(p => p.y));
        return Math.max(0, Math.floor(canvas.height - minY));
    }
};
