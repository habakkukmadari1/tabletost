import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function DonutViewer3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const donutRef = useRef<THREE.Mesh | null>(null);
  const icingRef = useRef<THREE.Mesh | null>(null);
  const sprinklesRef = useRef<THREE.Group | null>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const time = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null;

    // Camera
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 4;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting - Red/warm theme
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const redLight = new THREE.PointLight(0xff6b6b, 1.5);
    redLight.position.set(-3, 2, 2);
    scene.add(redLight);

    const ambientLight = new THREE.AmbientLight(0xff6b6b, 0.7);
    scene.add(ambientLight);

    // === DONUT BODY (BIGGER) ===
    const donutGeo = new THREE.TorusGeometry(2, 0.8, 64, 200);
    const donutMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      roughness: 0.6,
      metalness: 0.1,
    });
    const donut = new THREE.Mesh(donutGeo, donutMat);
    scene.add(donut);
    donutRef.current = donut;

    // === ICING LAYER (COLOR CHANGING) ===
    const icingGeo = new THREE.TorusGeometry(2, 0.6, 64, 200);
    const icingMat = new THREE.MeshStandardMaterial({
      color: 0xff6b6b,
      roughness: 0.3,
      metalness: 0.2,
      emissive: 0xff3333,
      emissiveIntensity: 0.2,
    });
    const icing = new THREE.Mesh(icingGeo, icingMat);
    icing.position.z = 0.1;
    scene.add(icing);
    icingRef.current = icing;

    // === REALISTIC SPRINKLES ON TOP ===
    const sprinklesGroup = new THREE.Group();
    sprinklesRef.current = sprinklesGroup;
    scene.add(sprinklesGroup);

    // Sprinkle colors that transition smoothly
    const sprinkleColors = [
      0xff4444, // bright red
      0xff6b6b, // medium red
      0xcc5555, // darker red
      0x8b4513, // chocolate
      0x6b3410, // maroon
      0x9d4040, // burgundy
    ];

    function createSprinkle(index: number, total: number) {
      const angle = (index / total) * Math.PI * 2;
      const radius = 2.1; // On top of donut

      // Smaller sprinkles
      const geo = new THREE.BoxGeometry(0.08, 0.03, 0.03);
      const colorIndex = index % sprinkleColors.length;
      const color = sprinkleColors[colorIndex];

      const mat = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.4,
        metalness: 0.3,
      });

      const sprinkle = new THREE.Mesh(geo, mat);

      // Position on top of the torus
      const height = Math.sin(angle * 3) * 0.2 + 0.3;
      sprinkle.position.x = Math.cos(angle) * radius;
      sprinkle.position.y = height;
      sprinkle.position.z = Math.sin(angle) * radius * 0.3;

      sprinkle.rotation.x = Math.random() * Math.PI;
      sprinkle.rotation.y = angle;
      sprinkle.rotation.z = Math.random() * Math.PI;

      return sprinkle;
    }

    // Add 120 realistic sprinkles
    for (let i = 0; i < 120; i++) {
      sprinklesGroup.add(createSprinkle(i, 120));
    }

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY.current = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      time.current += 0.01;

      if (donutRef.current && icingRef.current && sprinklesRef.current) {
        // Smooth rotation
        donutRef.current.rotation.y += (mouseX.current * 1.5 - donutRef.current.rotation.y) * 0.05;
        donutRef.current.rotation.x += (mouseY.current * 1.5 - donutRef.current.rotation.x) * 0.05;

        // Icing follows
        icingRef.current.rotation.copy(donutRef.current.rotation);
        sprinklesRef.current.rotation.copy(donutRef.current.rotation);

        // Auto-rotate
        donutRef.current.rotation.z += 0.002;

        // Smooth color transition for icing
        const colors = [0xff4444, 0xff6b6b, 0xcc5555, 0x8b4513, 0x6b3410];
        const colorIndex = Math.floor((time.current * 0.5) % colors.length);
        const nextColorIndex = (colorIndex + 1) % colors.length;
        const colorLerp = (time.current * 0.5) % 1;

        const currentColor = new THREE.Color(colors[colorIndex]);
        const nextColor = new THREE.Color(colors[nextColorIndex]);
        currentColor.lerp(nextColor, colorLerp);

        if (icingMat.color instanceof THREE.Color) {
          icingMat.color.copy(currentColor);
        }

        // Adjust emissive color to match
        if (icingMat.emissive instanceof THREE.Color) {
          icingMat.emissive.copy(currentColor);
          icingMat.emissiveIntensity = 0.2 + Math.sin(time.current) * 0.1;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
      }}
    />
  );
}
