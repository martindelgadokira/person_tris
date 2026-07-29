// Input handler for keyboard controls

class InputHandler {
    constructor() {
        this.keys = {};
        this.keyPressedThisFrame = {};
        
        // Bind event listeners
        window.addEventListener('keydown', (e) => this.onKeyDown(e));
        window.addEventListener('keyup', (e) => this.onKeyUp(e));
    }
    
    onKeyDown(e) {
        // Prevent default behavior for game keys
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
            e.preventDefault();
        }
        
        // Mark key as pressed
        if (!this.keys[e.code]) {
            this.keyPressedThisFrame[e.code] = true;
        }
        this.keys[e.code] = true;
    }
    
    onKeyUp(e) {
        this.keys[e.code] = false;
        this.keyPressedThisFrame[e.code] = false;
    }
    
    // Check if key is currently held down
    isKeyDown(keyCode) {
        return this.keys[keyCode] || false;
    }
    
    // Check if key was just pressed this frame (single press)
    isKeyPressed(keyCode) {
        return this.keyPressedThisFrame[keyCode] || false;
    }
    
    // Clear pressed keys (call at end of frame)
    clearPressedKeys() {
        this.keyPressedThisFrame = {};
    }
    
    // Get movement input (-1 for left, 0 for none, 1 for right)
    getHorizontalInput() {
        let input = 0;
        if (this.isKeyDown('ArrowLeft')) input -= 1;
        if (this.isKeyDown('ArrowRight')) input += 1;
        return input;
    }
    
    // Check if soft drop is active (down arrow)
    isSoftDropping() {
        return this.isKeyDown('ArrowDown');
    }
    
    // Check if hard drop was pressed (space)
    isHardDropPressed() {
        return this.isKeyPressed('Space');
    }
    
    // Check if rotate was pressed (up arrow)
    isRotatePressed() {
        return this.isKeyPressed('ArrowUp');
    }
    
    // Check if pause was pressed (P)
    isPausePressed() {
        return this.isKeyPressed('KeyP');
    }
    
    // Check if restart was pressed (R)
    isRestartPressed() {
        return this.isKeyPressed('KeyR');
    }
}
