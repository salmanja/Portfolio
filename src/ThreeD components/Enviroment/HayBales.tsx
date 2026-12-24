import { useGLTF } from "@react-three/drei";

export default function HayBalesModel(){
    const { scene } = useGLTF("/environment/hay-bales.glb");

    return (
        <group scale={1.75} position={[0, -1, 0]}>
            <primitive object={scene} />
        </group>
    )
}