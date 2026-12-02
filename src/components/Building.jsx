import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { Edges, Html } from '@react-three/drei';
import * as THREE from 'three';

export default function Building({ building, active, onSelect }) {
  const { camera } = useThree();
  const { height, position, color, name, number } = building;
  const windows = useMemo(() => {
    const items = [];
    const rows = Math.max(3, Math.floor(height * 3));
    for (let y = 0; y < rows; y += 1) {
      for (let x = -1; x <= 1; x += 1) {
        if ((x + y) % 3 !== 0) items.push([x * 0.34, 0.45 + y * 0.31, 0.506]);
      }
    }
    return items;
  }, [height]);

  return (
    <group position={position} onClick={(event) => { event.stopPropagation(); onSelect(building.id); }}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, height, 1.05]} />
        <meshStandardMaterial color={active ? '#d8bd7b' : '#24394c'} metalness={0.82} roughness={0.24} />
        <Edges color={active ? '#f7d88d' : '#7890a4'} threshold={15} />
      </mesh>
      {windows.map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z + 0.012]}>
          <planeGeometry args={[0.13, 0.17]} />
          <meshBasicMaterial color={active ? '#ffe7a7' : '#b7c9d8'} />
        </mesh>
      ))}
      <mesh position={[0, height + 0.12, 0]}>
        <boxGeometry args={[0.42, 0.16, 0.42]} />
        <meshStandardMaterial color="#b89b5e" metalness={0.85} roughness={0.25} emissive="#4d3512" />
      </mesh>
      {active && (
        <Html position={[0, height + 0.75, 0]} center distanceFactor={camera.position.length() / 12}>
          <div className="building-label"><span>{number}</span>{name}</div>
        </Html>
      )}
    </group>
  );
}
