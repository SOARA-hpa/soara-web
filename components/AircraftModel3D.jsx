"use client";

import React, { useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, PerspectiveCamera } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader';

// ========================================
// 機体モデル設定（本番実装時はここを変更）
// ========================================
const AIRCRAFT_MODELS = {
  X1: { type: 'glb', path: '/3d/SOARA-X1.glb' },
  X2: { type: 'glb', path: '/3d/SOARA-X2.glb' },
  X3: { type: 'glb', path: '/3d/SOARA-X3.glb' },
};

// 実機モデルかプレースホルダーかの判定（本番時は全てtrueに変更）
const IS_ACTUAL_MODEL = {
  X1: true,   // 実機モデル
  X2: true,   // OBJ+MTL 実機モデル
  X3: true,  // 実機モデル（本番時: true に変更）
};

function cloneAndRecolorX3Material(material) {
  const clonedMaterial = material.clone();
  const materialName = material.name || '';

  let color = '#d3d3d3';
  let metalness = 0.1;
  let roughness = 0.6;

  if (materialName.includes('カーボン')) {
    color = '#1a1a1a';
    metalness = 0.1;
    roughness = 0.4;
  } else if (materialName.includes('アルミニウム') || materialName.includes('青')) {
    color = '#3a6ea5';
    metalness = 0.9;
    roughness = 0.35;
  } else if (materialName.includes('ステンレス')) {
    color = '#c0c0c0';
    metalness = 1;
    roughness = 0.3;
  } else if (materialName.includes('マホガニー')) {
    color = '#6e3b1f';
    metalness = 0;
    roughness = 0.7;
  }

  if (clonedMaterial.color) {
    clonedMaterial.color.set(color);
  }
  if ('metalness' in clonedMaterial) {
    clonedMaterial.metalness = metalness;
  }
  if ('roughness' in clonedMaterial) {
    clonedMaterial.roughness = roughness;
  }
  clonedMaterial.needsUpdate = true;

  return clonedMaterial;
}

/**
 * 3Dモデルを読み込んで表示するコンポーネント
 */
function Model({ model, aircraft, autoRotate = false }) {
  const meshRef = useRef();
  let object = null;

  if (model?.type === 'glb') {
    const { scene } = useGLTF(model.path);
    object = scene;
  } else if (model?.type === 'obj') {
    const materials = useLoader(MTLLoader, model.mtl);
    materials.preload();
    const obj = useLoader(OBJLoader, model.obj, (loader) => {
      loader.setMaterials(materials);
    });
    object = obj;
  }

  const displayObject = useMemo(() => {
    if (!object || aircraft !== 'X3') {
      return object;
    }

    const clonedScene = object.clone(true);
    clonedScene.traverse((node) => {
      if (!node.isMesh || !node.material) {
        return;
      }

      node.material = Array.isArray(node.material)
        ? node.material.map(cloneAndRecolorX3Material)
        : cloneAndRecolorX3Material(node.material);
    });

    return clonedScene;
  }, [aircraft, object]);

  useFrame((_, delta) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  // X2は実機サイズのため1/100に縮小、その他は0.15スケール
  const scale = aircraft === 'X2' ? 0.0015 : 0.15;

  if (!displayObject) {
    return null;
  }

  if (aircraft === 'X3') {
    return (
      <group ref={meshRef}>
        <primitive
          object={displayObject}
          scale={scale}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </group>
    );
  }

  return (
    <primitive
      ref={meshRef}
      object={displayObject}
      scale={scale}
    />
  );
}


/**
 * ローディング中のフォールバック
 */
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#888888" wireframe />
    </mesh>
  );
}

/**
 * 3D機体モデル表示コンポーネント
 */
export default function AircraftModel3D({ aircraft = 'X1', className = '' }) {
  const [autoRotate, setAutoRotate] = useState(true);

  const modelDef = AIRCRAFT_MODELS[aircraft];
  const isActualModel = IS_ACTUAL_MODEL[aircraft];

  return (
    <div className={`w-full h-full relative ${className}`}>
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true }}
        style={{ background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[2.5, 1.5, 2.5]} fov={50} />

        {/* 照明設定 */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -5]} intensity={0.3} />

        {/* 3Dモデル */}
        <Suspense fallback={<LoadingFallback />}>
          <Model model={modelDef} aircraft={aircraft} autoRotate={autoRotate} />
        </Suspense>

        {/* 環境マッピング */}
        <Environment preset="city" />

        {/* カメラコントロール */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={0.67}
          maxDistance={20}
          autoRotate={autoRotate}
          autoRotateSpeed={1}
        />
      </Canvas>

      {/* コントロールパネル */}
      <div className="soara-aircraft-model-controls absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white z-10">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className="flex items-center gap-2 text-sm hover:text-blue-400 transition-colors"
        >
          <svg
            className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          <span>{autoRotate ? '自動回転: ON' : '自動回転: OFF'}</span>
        </button>
        {!isActualModel && (
          <p className="text-xs text-ink-3 mt-2">
            3Dモデル準備中（プレースホルダー表示）
          </p>
        )}
      </div>

      {/* 操作説明 */}
      <div className="soara-aircraft-model-instructions absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white text-xs z-10">
        <p className="font-semibold mb-1">操作方法:</p>
        <ul className="space-y-1 text-gray-300">
          <li>• ドラッグ: 回転</li>
          <li>• スクロール: ズーム</li>
          <li>• 右クリック: 移動</li>
        </ul>
      </div>
    </div>
  );
}

// GLTFモデルをプリロード
Object.values(AIRCRAFT_MODELS).forEach((m) => {
  if (m.type === 'glb') {
    useGLTF.preload(m.path);
  }
});
