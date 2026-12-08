import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { detectSoftwareWebGL, prefersReducedMotion, scheduleAfterDraw } from '../utils/webgl';

interface WaveFieldCanvasProps {
  themeDarknessRef?: React.MutableRefObject<number>;
  waveVisibilityRef?: React.MutableRefObject<number>;
}

const LIGHT_BG = new THREE.Color(0xf8fafc);
const DARK_BG = new THREE.Color(0x090d16);
const TEMP_BG = new THREE.Color(0xf8fafc);

export const WaveFieldCanvas: React.FC<WaveFieldCanvasProps> = ({
  themeDarknessRef,
  waveVisibilityRef,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isReduced = prefersReducedMotion();
    const isSoftwareGl = detectSoftwareWebGL();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(LIGHT_BG, 1);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = LIGHT_BG.clone();

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 3.6, 8.5);
    camera.lookAt(0, -0.4, 0);

    const segX = isMobile ? 48 : 88;
    const segY = isMobile ? 36 : 64;
    const planeGeo = new THREE.PlaneGeometry(22, 14, segX, segY);
    planeGeo.rotateX(-Math.PI * 0.44);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
      uDarkness: { value: themeDarknessRef?.current ?? 0 },
      uWaveAlpha: { value: waveVisibilityRef?.current ?? 1 },
    };

    const waveVertexShader = `
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uHover;
      varying float vElevation;
      varying float vDistToMouse;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        float waveA = sin(pos.x * 0.48 + uTime * 0.65) * cos(pos.z * 0.42 + uTime * 0.5) * 0.52;
        float waveB = sin(pos.x * 0.95 - uTime * 0.45 + pos.z * 0.65) * 0.2;

        vec2 mouseWorld = vec2(uMouse.x * 8.5, -uMouse.y * 5.2);
        float d = distance(pos.xz, mouseWorld);
        vDistToMouse = d;
        float cursorRipple = exp(-d * 0.36) * sin(d * 2.2 - uTime * 3.0) * 0.38 * uHover;
        float cursorLift = exp(-d * 0.28) * 0.34 * uHover;

        float elevation = waveA + waveB + cursorRipple + cursorLift;
        pos.y += elevation;
        vElevation = elevation;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = clamp((15.0 / -mvPosition.z) * (1.0 + max(0.0, elevation) * 0.5), 1.5, 4.2);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const waveLineMaterial = new THREE.ShaderMaterial({
      uniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      vertexShader: waveVertexShader,
      fragmentShader: `
        uniform float uDarkness;
        uniform float uWaveAlpha;
        varying float vElevation;
        varying float vDistToMouse;
        varying vec2 vUv;

        void main() {
          if (uWaveAlpha <= 0.002) discard;

          float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x)
                         * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
          float crest = smoothstep(-0.25, 0.78, vElevation);
          float mouseGlow = exp(-vDistToMouse * 0.38);

          vec3 lightBase = vec3(0.76, 0.82, 0.88);
          vec3 darkBase = vec3(0.14, 0.20, 0.30);
          vec3 baseCol = mix(lightBase, darkBase, uDarkness);

          vec3 lightSky = vec3(0.055, 0.647, 0.914);
          vec3 darkSky = vec3(0.220, 0.741, 0.973);
          vec3 skyCol = mix(lightSky, darkSky, uDarkness);

          vec3 lightGreen = vec3(0.396, 0.639, 0.051);
          vec3 darkGreen = vec3(0.518, 0.800, 0.086);
          vec3 greenCol = mix(lightGreen, darkGreen, uDarkness);

          vec3 tint = mix(skyCol, greenCol, crest);
          vec3 finalCol = mix(baseCol, tint, clamp(crest * 0.72 + mouseGlow * 0.85, 0.0, 1.0));

          float alphaBoost = mix(1.0, 1.15, uDarkness);
          float alpha = (0.20 + crest * 0.24 + mouseGlow * 0.28) * alphaBoost * edgeFade * uWaveAlpha;
          gl_FragColor = vec4(finalCol, alpha);
        }
      `,
    });

    const waveMesh = new THREE.Mesh(planeGeo, waveLineMaterial);
    waveMesh.position.y = -0.85;
    scene.add(waveMesh);

    const wavePointsMaterial = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: waveVertexShader,
      fragmentShader: `
        uniform float uDarkness;
        uniform float uWaveAlpha;
        varying float vElevation;
        varying float vDistToMouse;
        varying vec2 vUv;

        void main() {
          if (uWaveAlpha <= 0.002) discard;

          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.12, d);
          float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                         * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.8, vUv.y);

          float crest = smoothstep(-0.1, 0.75, vElevation);
          float mouseGlow = exp(-vDistToMouse * 0.42);
          vec3 skyCol = mix(vec3(0.055, 0.647, 0.914), vec3(0.220, 0.741, 0.973), uDarkness);
          vec3 greenCol = mix(vec3(0.396, 0.639, 0.051), vec3(0.518, 0.800, 0.086), uDarkness);
          vec3 col = mix(skyCol, greenCol, clamp(crest * 0.8, 0.0, 1.0));

          float alpha = soft * (0.34 + crest * 0.38 + mouseGlow * 0.36) * edgeFade * uWaveAlpha;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const wavePoints = new THREE.Points(planeGeo, wavePointsMaterial);
    wavePoints.position.y = -0.84;
    scene.add(wavePoints);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let targetHover = 0;
    let contextLost = false;

    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetMouseX = (e.clientX / w) * 2 - 1;
      targetMouseY = -(e.clientY / h) * 2 + 1;
      targetHover = 1;
    };

    const handlePointerLeave = () => {
      targetHover = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    const timerIds: number[] = [];

    const tick = () => {
      if (disposed || contextLost) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const targetDarkness = themeDarknessRef?.current ?? 0;
      const targetVisibility = waveVisibilityRef?.current ?? 1;

      const nextDarkness = isReduced
        ? targetDarkness
        : THREE.MathUtils.damp(uniforms.uDarkness.value, targetDarkness, 7.5, dt);
      const nextVisibility = isReduced
        ? targetVisibility
        : THREE.MathUtils.damp(uniforms.uWaveAlpha.value, targetVisibility, 8.0, dt);

      uniforms.uDarkness.value = nextDarkness;
      uniforms.uWaveAlpha.value = nextVisibility;

      TEMP_BG.copy(LIGHT_BG).lerp(DARK_BG, nextDarkness);
      renderer.setClearColor(TEMP_BG, 1);
      if (scene.background instanceof THREE.Color) {
        scene.background.copy(TEMP_BG);
      }

      if (!isReduced) {
        uniforms.uTime.value = elapsed;
        uniforms.uMouse.value.x = THREE.MathUtils.damp(uniforms.uMouse.value.x, targetMouseX, 5, dt);
        uniforms.uMouse.value.y = THREE.MathUtils.damp(uniforms.uMouse.value.y, targetMouseY, 5, dt);
        uniforms.uHover.value = THREE.MathUtils.damp(uniforms.uHover.value, targetHover, 4, dt);
      }

      renderer.render(scene, camera);

      if (isReduced) {
        const checkId = window.setTimeout(() => {
          if (!disposed) tick();
        }, 120);
        timerIds.push(checkId);
        return;
      }

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => timerIds.push(id));
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    renderer.render(scene, camera);
    if (isReduced) {
      const checkId = window.setTimeout(tick, 120);
      timerIds.push(checkId);
    } else if (isSoftwareGl) {
      scheduleAfterDraw(renderer, tick, (id) => timerIds.push(id));
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      timerIds.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      planeGeo.dispose();
      waveLineMaterial.dispose();
      wavePointsMaterial.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [themeDarknessRef, waveVisibilityRef]);

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      {fallback && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(14,165,233,0.12),transparent_60%)]"
        />
      )}
    </>
  );
};
