"use client";

import { avatarAsset } from "@/content/avatar";
import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";

export type PointerTarget = {
  x: number;
  y: number;
  active: boolean;
};

type SceneProps = {
  modelSrc: string;
  pointerRef: MutableRefObject<PointerTarget>;
  interactive: boolean;
  motion: boolean;
  onReady: () => void;
  onError: () => void;
  onTracked: (tracked: boolean) => void;
};

const rig = avatarAsset.rig;

function findBone(root: THREE.Object3D, names: readonly string[]) {
  const wanted = new Set(names.map((name) => name.toLowerCase()));
  const found: THREE.Bone[] = [];
  root.traverse((object) => {
    const bone = object as THREE.Bone;
    if (bone.isBone && wanted.has(bone.name.toLowerCase())) found.push(bone);
  });
  return found[0] ?? null;
}

function descendsFrom(bone: THREE.Object3D, ancestor: THREE.Object3D) {
  let current = bone.parent;
  while (current) {
    if (current === ancestor) return true;
    current = current.parent;
  }
  return false;
}

function driveBone(
  bone: THREE.Bone | null,
  yaw: number,
  pitch: number,
  rests: Map<string, THREE.Quaternion>,
  euler: THREE.Euler,
  offset: THREE.Quaternion,
  desired: THREE.Quaternion,
) {
  if (!bone) return;
  const rest = rests.get(bone.uuid);
  if (!rest) return;
  euler.set(pitch, yaw, 0);
  offset.setFromEuler(euler);
  desired.copy(rest).multiply(offset);
  bone.quaternion.slerp(desired, 1);
}

function AvatarModel({
  modelSrc,
  pointerRef,
  interactive,
  motion,
  onReady,
  onTracked,
}: Omit<SceneProps, "onError">) {
  const gltf = useGLTF(modelSrc);
  const cloned = useMemo(() => cloneSkeleton(gltf.scene), [gltf.scene]);
  const group = useRef<THREE.Group>(null);
  const head = useRef<THREE.Bone | null>(null);
  const leftEye = useRef<THREE.Bone | null>(null);
  const rightEye = useRef<THREE.Bone | null>(null);
  const eyesInheritHead = useRef(false);
  const rests = useRef(new Map<string, THREE.Quaternion>());
  const smoothed = useRef({ x: 0, y: 0 });
  const euler = useMemo(() => new THREE.Euler(0, 0, 0, rig.eulerOrder), []);
  const offset = useMemo(() => new THREE.Quaternion(), []);
  const desired = useMemo(() => new THREE.Quaternion(), []);

  useLayoutEffect(() => {
    const box = new THREE.Box3().setFromObject(cloned);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    cloned.position.sub(center);
    cloned.scale.setScalar(1.7 / maxDim);

    rests.current.clear();
    const boneNames: string[] = [];
    cloned.traverse((object) => {
      const bone = object as THREE.Bone;
      if (!bone.isBone) return;
      rests.current.set(bone.uuid, bone.quaternion.clone());
      boneNames.push(bone.name);
    });

    const matchedHead = findBone(cloned, rig.headBoneNames);
    const matchedLeft = findBone(cloned, rig.leftEyeBoneNames);
    const matchedRight = findBone(cloned, rig.rightEyeBoneNames);
    head.current = matchedHead;
    leftEye.current = matchedLeft;
    rightEye.current = matchedRight;
    eyesInheritHead.current = Boolean(
      matchedHead &&
        ((matchedLeft && descendsFrom(matchedLeft, matchedHead)) ||
          (matchedRight && descendsFrom(matchedRight, matchedHead))),
    );

    if (process.env.NODE_ENV === "development") {
      console.info("[avatar] bones", boneNames, {
        clips: gltf.animations.map((clip) => clip.name),
        head: matchedHead?.name ?? null,
        leftEye: matchedLeft?.name ?? null,
        rightEye: matchedRight?.name ?? null,
      });
    }

    onTracked(Boolean(matchedHead || matchedLeft || matchedRight));
    onReady();
  }, [cloned, gltf.animations, onReady, onTracked]);

  useFrame((state, delta) => {
    const pointer = interactive ? pointerRef.current : { x: 0, y: 0, active: false };
    const aim = 1 - Math.exp(-5.5 * delta);
    smoothed.current.x += ((pointer.active ? pointer.x : 0) - smoothed.current.x) * aim;
    smoothed.current.y += ((pointer.active ? pointer.y : 0) - smoothed.current.y) * aim;

    const headYaw = smoothed.current.x * rig.yawSign * rig.maxHeadYaw;
    const headPitch = smoothed.current.y * rig.pitchSign * rig.maxHeadPitch;
    const eyeYawFull = smoothed.current.x * rig.yawSign * rig.maxEyeYaw;
    const eyePitchFull = smoothed.current.y * rig.pitchSign * rig.maxEyePitch;
    const localEyeYaw = eyesInheritHead.current ? eyeYawFull - headYaw : eyeYawFull;
    const localEyePitch = eyesInheritHead.current ? eyePitchFull - headPitch : eyePitchFull;

    driveBone(head.current, headYaw, headPitch, rests.current, euler, offset, desired);
    driveBone(leftEye.current, localEyeYaw, localEyePitch, rests.current, euler, offset, desired);
    driveBone(rightEye.current, localEyeYaw, localEyePitch, rests.current, euler, offset, desired);

    if (!group.current || !motion) return;
    const idle = pointer.active ? 0 : Math.sin(state.clock.elapsedTime * 0.75) * 0.03;
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, idle, 2.2, delta);
  });

  return (
    <group ref={group}>
      <primitive object={cloned} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.86, 0]}>
        <circleGeometry args={[0.46, 40]} />
        <meshBasicMaterial color="#050608" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function DemandFrame() {
  const invalidate = useThree((state) => state.invalidate);
  useLayoutEffect(() => {
    invalidate();
  }, [invalidate]);
  return null;
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function AvatarScene({
  modelSrc,
  pointerRef,
  interactive,
  motion,
  onReady,
  onError,
  onTracked,
}: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let onScreen = true;
    let tabOpen = document.visibilityState === "visible";
    const commit = () => setActive(onScreen && tabOpen);
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        commit();
      },
      { threshold: 0.05 },
    );
    observer.observe(element);
    const onVisibility = () => {
      tabOpen = document.visibilityState === "visible";
      commit();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const dpr = useMemo(() => {
    const cores = navigator.hardwareConcurrency || 8;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const cap = connection?.saveData || cores <= 4 ? 1.15 : 1.5;
    return Math.min(window.devicePixelRatio || 1, cap);
  }, []);

  return (
    <div ref={root} className="absolute inset-0" role="img" aria-label="3D portrait of Nabeel Hussain">
      <Canvas
        dpr={dpr}
        frameloop={!active ? "never" : motion ? "always" : "demand"}
        camera={{ position: [0, 0.06, 3.35], fov: 30 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#14161c");
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <color attach="background" args={["#14161c"]} />
        <ambientLight intensity={0.55} />
        <hemisphereLight args={["#f4f0e6", "#1a1d24", 0.4]} />
        <directionalLight position={[2.4, 3.2, 3.4]} intensity={2.35} color="#fff4e6" />
        <directionalLight position={[-2.6, 1.1, -1.2]} intensity={0.55} color="#9db7ff" />
        <ModelErrorBoundary onError={onError}>
          <Suspense fallback={null}>
            <AvatarModel
              modelSrc={modelSrc}
              pointerRef={pointerRef}
              interactive={interactive && motion}
              motion={motion}
              onReady={onReady}
              onTracked={onTracked}
            />
          </Suspense>
        </ModelErrorBoundary>
        {!motion ? <DemandFrame /> : null}
      </Canvas>
    </div>
  );
}
