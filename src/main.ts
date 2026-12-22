// Temporary scaffold: only proves that TypeScript runs in the browser.
const canvas = document.querySelector<HTMLCanvasElement>('#game');
if (!canvas) {
  throw new Error('Canvas #game not found');
}

const context = canvas.getContext('2d');
if (!context) {
  throw new Error('2D context is not available');
}

const resize = (): void => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  context.fillStyle = '#0b0a0f';
  context.fillRect(0, 0, canvas.width, canvas.height);
};

window.addEventListener('resize', resize);
resize();
