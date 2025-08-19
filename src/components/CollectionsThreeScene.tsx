"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function CollectionsThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000511, 0.05);
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 4, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    currentMount.appendChild(renderer.domElement);
    
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.minDistance = 5;
    controls.maxDistance = 25;


    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x333333, 1.5);
    scene.add(hemisphereLight);
    
    const spotLight = new THREE.SpotLight(0x00aeff, 250, 50, Math.PI * 0.1, 0.5, 1);
    spotLight.position.set(10, 20, 10);
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 2048;
    spotLight.shadow.mapSize.height = 2048;
    scene.add(spotLight);

    const group = new THREE.Group();
    scene.add(group);

    const outerMaterial = new THREE.MeshStandardMaterial({
      color: "#00aeff",
      metalness: 1,
      roughness: 0.2,
      wireframe: true,
      emissive: "#00aeff",
      emissiveIntensity: 0.1,
    });
    
    const innerMaterial = new THREE.MeshPhysicalMaterial({
      color: "#b2ff59",
      metalness: 0.1,
      roughness: 0,
      transmission: 1,
      thickness: 1,
      ior: 2.33,
    });
    
    const outerGeometry = new THREE.IcosahedronGeometry(4, 1);
    const outerObject = new THREE.Mesh(outerGeometry, outerMaterial);
    outerObject.castShadow = true;
    group.add(outerObject);
    
    const innerGeometry = new THREE.TorusKnotGeometry(1.5, 0.5, 200, 32);
    const innerObject = new THREE.Mesh(innerGeometry, innerMaterial);
    innerObject.castShadow = true;
    group.add(innerObject);
    
    group.position.y = 5;


    const floorGeometry = new THREE.PlaneGeometry(50, 50);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x000511,
      metalness: 0.8,
      roughness: 0.3,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);


    let animationFrameId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      outerObject.rotation.y = elapsedTime * 0.2;
      outerObject.rotation.x = elapsedTime * 0.1;
      innerObject.rotation.y = -elapsedTime * 0.4;

      controls.update();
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
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(animationFrameId);
      outerGeometry.dispose();
      outerMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      floorGeometry.dispose();
      floorMaterial.dispose();
      controls.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}
