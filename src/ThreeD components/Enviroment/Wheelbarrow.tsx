import { useGLTF } from "@react-three/drei";

export default function WheelbarrowModel(){
    const { scene } = useGLTF("/environment/wheelbarrow.glb");

    return (
        <group scale={1.75} position={[0, -1, 0]}>
            <primitive object={scene} />
        </group>
    )
}