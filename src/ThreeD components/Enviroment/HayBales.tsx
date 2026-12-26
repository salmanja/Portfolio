import { useGLTF } from "@react-three/drei";

export default function HayBalesModel(){
    const { scene } = useGLTF("/environment/hay_bales.glb");

    return (
        <group scale={1.75} position={[7, 0, 6]}>
            <primitive object={scene} />
        </group>
    )
}