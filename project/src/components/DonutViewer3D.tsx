import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function DonutViewer3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const time = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // =============================
    // SCENE
    // =============================
    const scene = new THREE.Scene();
    scene.background = null;

    // =============================
    // CAMERA (larger view)
    // =============================
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 100);
    camera.position.set(0, 0, 2.5); // lower position to match text height

    // =============================
    // RENDERER
    // =============================
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;

    containerRef.current.appendChild(renderer.domElement);

    // =============================
    // LIGHTING – realistic
    // =============================
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.6);
    mainLight.position.set(5, 6, 5);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const warmLight = new THREE.PointLight(0xff6b6b, 0.9, 10);
    warmLight.position.set(-3, 2, 2);
    scene.add(warmLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    // =============================
    // DONUT BODY (smaller)
    // =============================
    const donutGeo = new THREE.TorusGeometry(1.0, 0.4, 64, 200);
    const donutMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      roughness: 0.8,
      metalness: 0.05,
    });

    const donut = new THREE.Mesh(donutGeo, donutMat);
    donut.castShadow = true;
    scene.add(donut);

    // =============================
    // ICING (realistic + glossy + smooth animation)
    // =============================
    const icingGeo = new THREE.TorusGeometry(1.0, 0.35, 64, 200);
    const icingMat = new THREE.MeshStandardMaterial({
      color: 0xff6b6b,
      roughness: 0.35,
      metalness: 0.25,
      emissive: 0xaa3333,
      emissiveIntensity: 0.15,
    });

    const icing = new THREE.Mesh(icingGeo, icingMat);
    icing.position.y = 0.06;
    icing.castShadow = true;
    scene.add(icing);

    // === SHINY TOP LAYER (gloss coat)
    const glossGeo = new THREE.TorusGeometry(1.0, 0.36, 64, 200);
    const glossMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      opacity: 0.3,
      transparent: true,
      roughness: 0.1,
      metalness: 0.5,
    });

    const gloss = new THREE.Mesh(glossGeo, glossMat);
    gloss.position.y = 0.1;
    gloss.castShadow = false;
    scene.add(gloss);

    // =============================
    // SPRINKLES (on the donut surface)
    // =============================
    const sprinkles = new THREE.Group();
    scene.add(sprinkles);

    const sprinkleColors = [
      0xff4444,
      0xffbbbb,
      0xffffff,
      0xff6b6b,
      0x8b4513,
      0xffd700,
    ];

    const totalSprinkles = 80;

    for (let i = 0; i < totalSprinkles; i++) {
      const angle = (i / totalSprinkles) * Math.PI * 2;
      const tubeAngle = Math.random() * Math.PI * 2;
      
      // Position on the torus surface
      const tubeRadius = 0.4; // matches donut tube radius
      const torusRadius = 1.0; // matches donut radius
      
      const x = (torusRadius + tubeRadius * Math.cos(tubeAngle)) * Math.cos(angle);
      const y = tubeRadius * Math.sin(tubeAngle);
      const z = (torusRadius + tubeRadius * Math.cos(tubeAngle)) * Math.sin(angle);

      const geo = new THREE.BoxGeometry(0.06, 0.015, 0.015);
      const mat = new THREE.MeshStandardMaterial({
        color: sprinkleColors[i % sprinkleColors.length],
        roughness: 0.3,
        metalness: 0.3,
      });

      const s = new THREE.Mesh(geo, mat);
      s.position.set(x, y, z);
      
      // Rotate sprinkle to align with surface
      s.rotation.x = Math.random() * Math.PI;
      s.rotation.y = angle;
      s.rotation.z = tubeAngle;

      sprinkles.add(s);
    }

    // =============================
    // MOUSE ROTATION
    // =============================
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY.current = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // =============================
    // ANIMATION LOOP
    // =============================
    const animate = () => {
      requestAnimationFrame(animate);
      time.current += 0.015;

      // smooth mouse rotation with continuous subtle idle animation
      const idleRotX = Math.sin(time.current * 0.3) * 0.3;
      const idleRotY = Math.cos(time.current * 0.4) * 0.4;

      donut.rotation.y += ((mouseX.current * 1.2 + idleRotY) - donut.rotation.y) * 0.06;
      donut.rotation.x += ((mouseY.current * 1.2 + idleRotX) - donut.rotation.x) * 0.06;

      icing.rotation.copy(donut.rotation);
      gloss.rotation.copy(donut.rotation);
      sprinkles.rotation.copy(donut.rotation);

      // icing rainbow color cycle
      const colors = [
        0xff6b6b,
        0xff4444,
        0xcc5555,
        0x8b4513,
        0xff77a9,
      ];

      const idx = Math.floor(time.current % colors.length);
      const nextIdx = (idx + 1) % colors.length;
      const t = time.current % 1;

      const c1 = new THREE.Color(colors[idx]);
      const c2 = new THREE.Color(colors[nextIdx]);
      c1.lerp(c2, t);

      icingMat.color.copy(c1);
      icingMat.emissive.copy(c1);

      renderer.render(scene, camera);
    };

    animate();

    // =============================
    // RESIZE
    // =============================
    const handleResize = () => {
      if (!containerRef.current) return;
      const nw = containerRef.current.clientWidth;
      const nh = containerRef.current.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        inset: 0,
      }}
    />
  );
}
