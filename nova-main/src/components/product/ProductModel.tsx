import { useRef, useMemo, Suspense } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useProduct } from '@/lib/product-context';
import { HOTSPOTS } from '@/lib/constants';
import type { HotspotId } from '@/types';

// ─── Materials ─────────────────────────────────────────────

function useBodyMaterial() {
  const { finish } = useProduct();
  return useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(finish.color),
      metalness: finish.metalness,
      roughness: finish.roughness,
      clearcoat: 0.4,
      clearcoatRoughness: 0.3,
      reflectivity: 0.6,
    });
    return mat;
  }, [finish]);
}

// ─── Procedural NOVA ONE Device ────────────────────────────

function ProceduralDevice() {
  const group = useRef<THREE.Group>(null);
  const bodyMat = useBodyMaterial();
  const { activeHotspot, setActiveHotspot } = useProduct();
  const { pointer } = useThree();

  // Display material — emissive screen
  const displayMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#020408'),
        emissive: new THREE.Color('#06b8e6'),
        emissiveIntensity: 0.15,
        metalness: 0.2,
        roughness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      }),
    [],
  );

  // Glass overlay for display
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0a0a0e'),
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.9,
        transparent: true,
        opacity: 0.3,
        ior: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
      }),
    [],
  );

  // LED emissive material
  const ledMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#2fd0ff'),
        emissive: new THREE.Color('#2fd0ff'),
        emissiveIntensity: 2,
      }),
    [],
  );

  // Dial material — brushed metal
  const dialMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#3a3a44'),
        metalness: 1,
        roughness: 0.3,
        clearcoat: 0.5,
      }),
    [],
  );

  // Inner core glow
  const coreMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0a3a4a'),
        emissive: new THREE.Color('#06b8e6'),
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.8,
      }),
    [],
  );

  // Smooth pointer-following rotation
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!group.current) return;

    // Slow auto-rotation
    group.current.rotation.y += delta * 0.15;

    // Cursor influence (subtle)
    targetRot.current.x = pointer.y * 0.15;
    targetRot.current.y += pointer.x * 0.002;

    // Float
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.8) * 0.05;

    // Dim non-active parts
    const isActive = activeHotspot !== null;
    bodyMat.opacity = isActive ? 0.85 : 1;
    bodyMat.transparent = isActive;
    displayMat.emissiveIntensity = activeHotspot === 'display' ? 0.5 : 0.15;
    coreMat.emissiveIntensity = activeHotspot === 'core' ? 1.5 : 0.6;
    ledMat.emissiveIntensity = activeHotspot === 'battery' ? 3 : 2;
  });

  return (
    <group ref={group} dispose={null}>
      {/* ── Main body — rounded slab ── */}
      <mesh material={bodyMat} castShadow receiveShadow>
        <boxGeometry args={[1.8, 3.2, 0.45]} />
      </mesh>

      {/* Beveled edge frame */}
      <mesh material={bodyMat} position={[0, 0, 0.225]}>
        <boxGeometry args={[1.65, 3.05, 0.05]} />
      </mesh>

      {/* ── Display ── */}
      <mesh position={[0, 0.35, 0.235]} material={displayMat}>
        <boxGeometry args={[1.5, 2.1, 0.02]} />
      </mesh>

      {/* Display glass overlay */}
      <mesh position={[0, 0.35, 0.24]} material={glassMat}>
        <boxGeometry args={[1.55, 2.15, 0.01]} />
      </mesh>

      {/* Display inner UI lines (decorative) */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.35 + (i - 1) * 0.6, 0.243]}>
          <boxGeometry args={[1.2, 0.015, 0.005]} />
          <meshStandardMaterial
            color="#2fd0ff"
            emissive="#2fd0ff"
            emissiveIntensity={0.3}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}

      {/* ── Control Dial ── */}
      <mesh position={[0, -0.15, 0.24]} material={dialMat} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.08, 48]} rotation={[Math.PI / 2, 0, 0]} />
      </mesh>

      {/* Dial ridge detail */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.25, -0.15, 0.28]}
            material={dialMat}
          >
            <boxGeometry args={[0.02, 0.06, 0.02]} />
          </mesh>
        );
      })}

      {/* Dial center LED */}
      <mesh position={[0, -0.15, 0.29]} material={ledMat}>
        <circleGeometry args={[0.05, 24]} />
      </mesh>

      {/* ── Smart Core (visible through translucent back) ── */}
      <mesh position={[0, -0.05, -0.15]} material={coreMat}>
        <sphereGeometry args={[0.35, 32, 32]} />
      </mesh>

      {/* Core ring detail */}
      <mesh position={[0, -0.05, -0.2]} rotation={[Math.PI / 2, 0, 0]} material={ledMat}>
        <torusGeometry args={[0.3, 0.015, 16, 64]} />
      </mesh>

      {/* ── Battery indicator LEDs ── */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[-0.45 + i * 0.3, -0.4, 0.24]} material={ledMat}>
          <circleGeometry args={[0.03, 16]} />
        </mesh>
      ))}

      {/* ── Side buttons ── */}
      <mesh position={[0.95, 0.5, 0]} material={bodyMat} castShadow>
        <boxGeometry args={[0.04, 0.4, 0.12]} />
      </mesh>
      <mesh position={[0.95, -0.1, 0]} material={bodyMat} castShadow>
        <boxGeometry args={[0.04, 0.25, 0.12]} />
      </mesh>

      {/* ── Top sensor strip ── */}
      <mesh position={[0, 1.45, 0.1]} material={ledMat}>
        <boxGeometry args={[0.6, 0.02, 0.02]} />
      </mesh>

      {/* ── Hotspots ── */}
      {HOTSPOTS.map((spot) => (
        <HotspotMarker
          key={spot.id}
          id={spot.id}
          label={spot.label}
          position={spot.position}
          active={activeHotspot === spot.id}
          onClick={() =>
            setActiveHotspot(activeHotspot === spot.id ? null : spot.id)
          }
        />
      ))}
    </group>
  );
}

// ─── Hotspot Marker ────────────────────────────────────────

function HotspotMarker({
  id,
  label,
  position,
  active,
  onClick,
}: {
  id: HotspotId;
  label: string;
  position: [number, number, number];
  active: boolean;
  onClick: () => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      const t = state.clock.elapsedTime;
      const scale = 1 + Math.sin(t * 2) * 0.15;
      ringRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={position}>
      {/* Invisible larger hit area */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'default')}
      >
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Pulsing ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.05, 0.07, 32]} />
        <meshBasicMaterial
          color="#2fd0ff"
          transparent
          opacity={active ? 1 : 0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Center dot */}
      <mesh>
        <circleGeometry args={[0.025, 16]} />
        <meshBasicMaterial color="#2fd0ff" />
      </mesh>

      {/* Label */}
      <Html
        position={[0.15, 0, 0]}
        center
        distanceFactor={6}
        occlude
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        <div
          className={`text-[10px] font-medium tracking-wider transition-opacity duration-300 ${
            active ? 'text-volt-300 opacity-100' : 'text-ink-300 opacity-60'
          }`}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}

// ─── GLB Model Loader (for future use) ──────────────────────

function GLBModel() {
  // Attempts to load /models/nova-one.glb. If the file doesn't exist,
  // Drei's useGLTF will throw and the ErrorBoundary in ProductCanvas
  // will fall back to the procedural model.
  const { scene } = useGLTF('/models/nova-one.glb');
  return <primitive object={scene} />;
}

// ─── Main ProductModel ─────────────────────────────────────

export default function ProductModel() {
  const glbAvailable = useMemo(() => {
    try {
      const req = new XMLHttpRequest();
      req.open('HEAD', '/models/nova-one.glb', false);
      req.send();
      return req.status === 200;
    } catch {
      return false;
    }
  }, []);

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.2}
      floatIntensity={0.4}
      floatingRange={[-0.05, 0.05]}
    >
      <Suspense fallback={<ProceduralDevice />}>
        {glbAvailable ? <GLBModel /> : <ProceduralDevice />}
      </Suspense>
    </Float>
  );
}
