"use client";

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [animationSpeed, setAnimationSpeed] = useState(0.5);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.15);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00AEEF, 10, 100);
    pointLight.position.set(-5, 5, 5);
    pointLight.castShadow = true;
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xB2FF59, 10, 100);
    pointLight2.position.set(5, -5, 2);
    pointLight2.castShadow = true;
    scene.add(pointLight2);
    

    // Object
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 256, 32);
    const material = new THREE.MeshStandardMaterial({
      color: "#00AEEF",
      metalness: 0.9,
      roughness: 0.1,
      emissive: "#000000",
    });
    const character = new THREE.Mesh(geometry, material);
    character.castShadow = true;
    character.receiveShadow = true;
    scene.add(character);

    // Animation
    let animationFrameId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getDelta();
      character.rotation.x += 0.2 * animationSpeed * elapsedTime;
      character.rotation.y += 0.4 * animationSpeed * elapsedTime;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
    };
  }, [animationSpeed]);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64 bg-card/50 backdrop-blur-sm p-4 rounded-lg shadow-lg">
        <Label htmlFor="speed-slider" className="text-white">Animation Speed</Label>
        <Slider
          id="speed-slider"
          min={0}
          max={2}
          step={0.1}
          value={[animationSpeed]}
          onValueChange={(value) => setAnimationSpeed(value[0])}
          className="mt-2"
        />
      </div>
    </div>
  );
}
