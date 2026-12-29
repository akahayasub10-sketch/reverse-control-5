export class InputHandler {
  constructor() {
    this.keys = new Set();
    this.jumpJustPressed = false;
    this.jumpHeld = false;

    this.onKeyDown = (e) => {
      const code = e.code;
      if (this.isGameKey(code)) {
        e.preventDefault();
      }

      if (!this.keys.has(code) && this.isJumpKey(code)) {
        this.jumpJustPressed = true;
      }

      this.keys.add(code);
      this.syncJumpHeld();
    };

    this.onKeyUp = (e) => {
      this.keys.delete(e.code);
      this.syncJumpHeld();
    };

    this.onBlur = () => {
      this.keys.clear();
      this.jumpJustPressed = false;
      this.jumpHeld = false;
    };

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
  }

  isJumpKey(code) {
    return code === 'Space' || code === 'ArrowUp' || code === 'KeyW';
  }

  isGameKey(code) {
    return (
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'Space' ||
      code === 'KeyA' ||
      code === 'KeyD' ||
      code === 'KeyW'
    );
  }

  syncJumpHeld() {
    this.jumpHeld =
      this.keys.has('Space') ||
      this.keys.has('ArrowUp') ||
      this.keys.has('KeyW');
  }

  getMoveAxis(reversed = false) {
    const left = this.keys.has('ArrowLeft') || this.keys.has('KeyA');
    const right = this.keys.has('ArrowRight') || this.keys.has('KeyD');
    let axis = (right ? 1 : 0) - (left ? 1 : 0);
    if (reversed) {
      axis = -axis;
    }
    return axis;
  }

  consumeJumpPressed() {
    const pressed = this.jumpJustPressed;
    this.jumpJustPressed = false;
    return pressed;
  }

  destroy() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
  }
}
