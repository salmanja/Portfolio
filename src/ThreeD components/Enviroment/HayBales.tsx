import { useGLTF } from "@react-three/drei";
import { useRef, useEffect } from "react";
import { Group, Box3 } from "three";

type HayBalesProps ={
    onBoxUpdate: (box:Box3) =>void;
}

export default function HayBalesModel({onBoxUpdate}: HayBalesProps) {
  const { scene } = useGLTF("/environment/hay_bales.glb");

  const groupRef = useRef<Group>(null);

  useEffect(() => {
    if(!groupRef.current) return;

    const hayBox = new Box3().setFromObject(groupRef.current);
    onBoxUpdate(hayBox);
  }, []);

  return (
    <group ref={groupRef} scale={1.75} position={[10, -1.35, 6]}>
      <primitive object={scene} />
    </group>
  );
}
