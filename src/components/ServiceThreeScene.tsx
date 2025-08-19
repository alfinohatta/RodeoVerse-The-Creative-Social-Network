"use client";

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';

type GeometryType = 'Torus' | 'Sphere' | 'Cone' | 'Box';

export function ServiceThreeScene({ geometry: geometryType }: { geometry: GeometryType }) {
  const mountRef = useRef<HTMLDivElement>(null);

  const geometry = useMemo(() => {
    switch (geometryType) {
      case 'Torus':
        return new THREE.TorusKnotGeometry(0.8, 0.25, 128, 16);
      case 'Sphere':
        return new THREE.SphereGeometry(1.2, 64, 64);
      case 'Cone':
        return new THREE.ConeGeometry(1, 2, 64);
      case 'Box':
        return new THREE.BoxGeometry(1.8, 1.8, 1.8);
      default:
        return new THREE.BoxGeometry(2, 2, 2);
    }
  }, [geometryType]);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x000000, 0.8);
    scene.add(hemisphereLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
    directionalLight.position.set(3, 5, 2);
    scene.add(directionalLight);

    const material = new THREE.MeshPhysicalMaterial({
      color: "#00AEEF",
      metalness: 0.8,
      roughness: 0.1,
      sheen: 0.5,
      sheenColor: new THREE.Color("#B2FF59"),
    });
    const object = new THREE.Mesh(geometry, material);
    scene.add(object);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
        const { clientX, clientY } = event;
        const { left, top, width, height } = currentMount.getBoundingClientRect();
        mouseX = ((clientX - left) / width) * 2 - 1;
        mouseY = -((clientY - top) / height) * 2 + 1;
    }
    
    currentMount.addEventListener('mousemove', onMouseMove);

    let animationFrameId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getDelta();
      object.rotation.y += (mouseX - object.rotation.y) * 0.1;
      object.rotation.x += (mouseY - object.rotation.x) * 0.1;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      currentMount.removeEventListener('mousemove', onMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
    };
  }, [geometry]);

  return <div ref={mountRef} className="w-full h-full" />;
}
