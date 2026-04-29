import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

const ParticleRing = () => {
  const points = useRef();
  
  const particlesCount = 2000;
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const radius = 3 + (Math.random() * 2);
        
        positions[i * 3] = Math.cos(theta) * radius;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
        positions[i * 3 + 2] = Math.sin(theta) * radius;
        
        // Neon color palette mix
        const mix = Math.random();
        let colorHex = '#8A2BE2'; // Purple
        if (mix > 0.6) colorHex = '#00E5FF'; // Cyan
        if (mix > 0.9) colorHex = '#FF4D6D'; // Pink
        
        const color = new THREE.Color(colorHex);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (points.current) {
        points.current.rotation.y = state.clock.elapsedTime * 0.05;
        points.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <points ref={points}>
        <bufferGeometry>
            <bufferAttribute
                attach="attributes-position"
                count={particlesCount}
                array={positions}
                itemSize={3}
            />
            <bufferAttribute
                attach="attributes-color"
                count={particlesCount}
                array={colors}
                itemSize={3}
            />
        </bufferGeometry>
        <pointsMaterial
            size={0.03}
            vertexColors
            transparent
            opacity={0.6}
            sizeAttenuation
        />
    </points>
  );
};

const AnimatedSphere = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere args={[1.5, 64, 64]} position={[0, 0, -2]}>
            <MeshDistortMaterial 
                color="#0B0F1A"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0.2}
                metalness={0.8}
            />
        </Sphere>
    </Float>
  );
};

const HeroScene = () => {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full opacity-70">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#00E5FF" />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#8A2BE2" />
        <Stars radius={100} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />
        <AnimatedSphere />
        <ParticleRing />
      </Canvas>
    </div>
  );
};

export default HeroScene;
