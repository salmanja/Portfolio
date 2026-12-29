import { useGLTF } from "@react-three/drei";
import { useRef, useEffect } from "react";
import { Group, Box3 } from "three";

export default function WheelbarrowModel(){
    const { scene } = useGLTF("/environment/wheelbarrow.glb");

     const groupRef = useRef<Group>(null);

     useEffect(() => {
        if(!groupRef.current) return;
        
        const wheelbarrowBox = new Box3().setFromObject(groupRef.current);
        console.log("wheelbarrow box: ", wheelbarrowBox);
     })

    return (
        <group ref={groupRef} scale={0.5} position={[-6, 0, 8]}>
            <primitive object={scene} />
        </group>
    )
}