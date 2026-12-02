import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls, Stars } from '@react-three/drei';
import Building from './Building.jsx';
import { buildings } from '../data/buildings.js';

function City() {
  const [active, setActive] = useState('admission');

  return (
    <>
      <color attach="background" args={['#071426']} />
      <fog attach="fog" args={['#071426', 12, 27]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 9, 5]} intensity={2.1} color="#ffe4ad" castShadow />
      <pointLight position={[-5, 5, -4]} intensity={28} color="#6c9fc7" distance={18} />
      <Stars radius={55} depth={35} count={900} factor={3} fade speed={0.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0b1724" metalness={0.45} roughness={0.8} />
      </mesh>
      <gridHelper args={[30, 30, '#34495c', '#172b3d']} position={[0, -0.055, 0]} />
      {buildings.map((building) => (
        <Building key={building.id} building={building} active={active === building.id} onSelect={setActive} />
      ))}
      <ContactShadows position={[0, -0.06, 0]} opacity={0.5} scale={24} blur={2.5} far={8} />
      <OrbitControls makeDefault minDistance={7} maxDistance={20} maxPolarAngle={Math.PI / 2.05} target={[0, 2, 0]} />
    </>
  );
}

export default function CityScene() {
  return (
    <div className="city-canvas">
      <Canvas camera={{ position: [10, 8, 13], fov: 42 }} dpr={[1, 1.7]} shadows>
        <Suspense fallback={null}><City /></Suspense>
      </Canvas>
      <div className="scene-hint">DRAG TO ROTATE <span>·</span> SCROLL TO ZOOM <span>·</span> CLICK A TOWER</div>
    </div>
  );
}
