import {
  BoxGeometry,
  Color,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
if (!canvas) {
  throw new Error('Canvas #game not found');
}

const renderer = new WebGLRenderer({ canvas, antialias: true });

const scene = new Scene();
scene.background = new Color(0x0b0a0f);

// The aspect ratio is set by resize() below.
const camera = new PerspectiveCamera(60, 1, 0.1, 100);
camera.position.z = 3;

const cube = new Mesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial({ color: 0x9a9a9a }));
scene.add(cube);

// Warm light from one side, cold light from the other.
const warmLight = new DirectionalLight(0xff9a4a, 3);
warmLight.position.set(-3, 2, 2);
const coldLight = new DirectionalLight(0x4a6cff, 2);
coldLight.position.set(3, -1, 1);
scene.add(warmLight, coldLight);

const resize = (): void => {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  // CSS already sizes the canvas, so only the drawing buffer changes here.
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
};

window.addEventListener('resize', resize);
resize();

// `time` is in milliseconds, so the rotation speed does not depend on the frame rate.
renderer.setAnimationLoop((time) => {
  const seconds = time / 1000;
  cube.rotation.set(seconds * 0.5, seconds * 0.8, 0);
  renderer.render(scene, camera);
});
