import { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import * as THREE from 'three';
import ProductModel from './ProductModel';
import { useProduct } from '@/lib/product-context';
import { HOTSPOTS } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// ─── Camera controller ─────────────────────────────────────

interface CameraControllerProps {
  scrollProgress: number;
  sectionIndex: number;
}

function CameraController({ scrollProgress, sectionIndex }: CameraControllerProps) {
  const { camera } = useThree();
  const { activeHotspot } = useProduct();
  const reduced = useReducedMotion();
  const targetPos = useRef(new THREE.Vector3(0, 0, 6));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    if (reduced) {
      camera.position.lerp(new THREE.Vector3(0, 0, 6), delta * 2);
      camera.lookAt(0, 0, 0);
      return;
    }

    // Scroll-driven camera
    const p = scrollProgress;
    const angle = p * Math.PI * 0.6;
    const radius = 6 - p * 1.5;
    targetPos.current.set(
      Math.sin(angle) * radius,
      Math.sin(p * Math.PI) * 0.5,
      Math.cos(angle) * radius,
    );

    // Hotspot focus
    if (activeHotspot) {
      const spot = HOTSPOTS.find((h) => h.id === activeHotspot);
      if (spot) {
        targetPos.current.set(
          spot.position[0] * 2,
          spot.position[1] * 2 + 0.5,
          spot.position[2] * 2 + 3,
        );
        targetLook.current.set(...spot.position);
      }
    } else {
      targetLook.current.set(0, 0, 0);
    }

    camera.position.lerp(targetPos.current, delta * 1.5);
    camera.lookAt(targetLook.current);
  });

  return null;
}

// ─── Lighting ──────────────────────────────────────────────

function SceneLighting() {
  const { activeHotspot } = useProduct();
  const keyLight = useRef<THREE.SpotLight>(null);

  useFrame((state) => {
    if (keyLight.current) {
      keyLight.current.intensity = activeHotspot
        ? 30
        : 25 + Math.sin(state.clock.elapsedTime * 0.5) * 3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight
        ref={keyLight}
        position={[5, 8, 5]}
        angle={0.4}
        penumbra={1}
        intensity={25}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-5, 2, -3]} intensity={10} color="#06b8e6" />
      <pointLight position={[3, -3, 4]} intensity={5} color="#2fd0ff" />
      <directionalLight position={[0, 5, 5]} intensity={0.3} />
    </>
  );
}

// ─── Particles ─────────────────────────────────────────────

function Particles({ count = 60 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      const positions = points.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.001;
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#2fd0ff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Error Boundary / Fallback ─────────────────────────────

function CanvasErrorBoundary({ children }: { children: React.ReactNode }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handler = (e: ErrorEvent) => {
      if (e.message.includes('WebGL') || e.message.includes('gl')) {
        setHasError(true);
      }
    };
    window.addEventListener('error', handler);
    return () => window.removeEventListener('error', handler);
  }, []);

  if (hasError) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="glass rounded-2xl p-8 text-center max-w-sm">
          <p className="text-ink-100 font-display text-lg mb-2">
            Your browser doesn't support the interactive 3D experience.
          </p>
          <p className="text-ink-400 text-sm">
            You can still explore the rest of the page in standard view.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

// ─── Main Canvas ───────────────────────────────────────────

interface ProductCanvasProps {
  scrollProgress?: number;
  sectionIndex?: number;
  isMobile?: boolean;
}

export default function ProductCanvas({
  scrollProgress = 0,
  sectionIndex = 0,
  isMobile = false,
}: ProductCanvasProps) {
  return (
    <CanvasErrorBoundary>
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <SceneLighting />
          <ProductModel />
          <Environment preset="city" />
          <ContactShadows
            position={[0, -2.2, 0]}
            opacity={0.5}
            scale={8}
            blur={2.5}
            far={4}
            color="#000000"
          />
          {!isMobile && <Particles count={isMobile ? 20 : 60} />}
          <CameraController scrollProgress={scrollProgress} sectionIndex={sectionIndex} />
        </Suspense>
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
