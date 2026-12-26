import { useGLTF } from "@react-three/drei";

export default function WheelbarrowModel(){
    const { scene } = useGLTF("/environment/wheelbarrow.glb");

    return (
        <group scale={0.5} position={[-6, 0, 8]}>
            <primitive object={scene} />
        </group>
    )
}