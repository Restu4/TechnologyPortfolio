"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SphereNetwork() {
  const groupRef = useRef<THREE.Group>(null!);

  const { nodes, connections } = useMemo(() => {
    const count = 70;
    const pts: THREE.Vector3[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * radius * 2.2,
          y * 2.2,
          Math.sin(theta) * radius * 2.2
        )
      );
    }

    const conns: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = pts[i].distanceTo(pts[j]);
        if (dist < 2.8 && Math.random() < 0.4) {
          conns.push([i, j]);
        }
      }
    }

    return { nodes: pts, connections: conns };
  }, []);

  const lineGeometry = useMemo(() => {
    const positions: number[] = [];
    connections.forEach(([i, j]) => {
      positions.push(nodes[i].x, nodes[i].y, nodes[i].z);
      positions.push(nodes[j].x, nodes[j].y, nodes[j].z);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodes, connections]);

  const nodeGeometry = useMemo(() => {
    const positions = nodes.flatMap((n) => [n.x, n.y, n.z]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;

    group.rotation.y = clock.getElapsedTime() * 0.12;
    group.rotation.x = Math.sin(clock.getElapsedTime() * 0.08) * 0.1;
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#a1a1aa" opacity={0.2} transparent />
      </lineSegments>
      <points geometry={nodeGeometry}>
        <pointsMaterial
          size={0.12}
          color="#e4e4e7"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function NetworkSphere() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <SphereNetwork />
      </Canvas>
    </div>
  );
}
