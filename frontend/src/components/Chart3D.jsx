import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildData } from './Chart2D';

function label(text, color = '#0f172a', size = 64) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.font = `bold ${size}px sans-serif`; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 256, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
  return s;
}

// 3D column chart with X and Y axis names. Drag to rotate, scroll to zoom.
export default function Chart3D({ rows, x, y, canvasRef }) {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const w = el.clientWidth, h = 460;
    const { labels, datasets } = buildData(rows, x, y, 'bar');
    const values = datasets[0].data.slice(0, 30);
    const max = Math.max(...values, 1);
    const span = values.length * 1.4;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ffffff');
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    camera.position.set(span * 0.2, 12, Math.max(span * 0.8, 20));

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);
    if (canvasRef) canvasRef.current = renderer.domElement;

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const light = new THREE.DirectionalLight(0xffffff, 0.9);
    light.position.set(10, 20, 10);
    scene.add(light);
    scene.add(new THREE.GridHelper(Math.max(span, 10), 20, 0xcbd5e1, 0xe2e8f0));

    values.forEach((v, i) => {
      const height = Math.max((v / max) * 10, 0.05);
      const px = i * 1.4 - span / 2;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1, height, 1),
        new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.58 - (i / values.length) * 0.25, 0.7, 0.5) })
      );
      mesh.position.set(px, height / 2, 0);
      scene.add(mesh);
      const tick = label(String(labels[i]).slice(0, 9), '#334155', 44);
      tick.scale.set(2.6, 0.65, 1);
      tick.position.set(px, -0.4, 1.4);
      scene.add(tick);
    });

    const xTitle = label(`X: ${x}`, '#2563eb');
    xTitle.scale.set(8, 2, 1);
    xTitle.position.set(0, -1.6, 3.4);
    scene.add(xTitle);
    const yTitle = label(`Y: ${y}`, '#dc2626');
    yTitle.scale.set(8, 2, 1);
    yTitle.position.set(-span / 2 - 1, 11.5, 0);
    scene.add(yTitle);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 3, 0);
    let frame;
    const loop = () => { controls.update(); renderer.render(scene, camera); frame = requestAnimationFrame(loop); };
    loop();

    return () => {
      cancelAnimationFrame(frame);
      controls.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, [rows, x, y]);

  return <div ref={mount} className="w-full" />;
}
