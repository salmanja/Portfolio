import { useFrame } from "@react-three/fiber";
import type { HorseControllerProps } from "../Types/types";

export default function HorseController({
  keys,
  horseRef,
}: HorseControllerProps) {
  useFrame((_state, delta) => {
    const horsePosition = horseRef.current?.position;
    const horseRotation = horseRef.current?.rotation;
    if (!horsePosition || !horseRotation) return;

    const speed = 3.5 * delta;

    let nextX = horsePosition.x;
    let nextZ = horsePosition.z;

    if (keys.current.has("ArrowUp")) {
      nextZ -= speed;
      horseRotation.y = Math.PI;
    }
    if (keys.current.has("ArrowDown")) {
      nextZ += speed;
      horseRotation.y = 2 * Math.PI;
    }
    if (keys.current.has("ArrowLeft")) {
      nextX -= speed;
      horseRotation.y = (3 * Math.PI) / 2; 
    }
    if (keys.current.has("ArrowRight")) {
      nextX += speed;
      horseRotation.y = Math.PI / 2;
    }

    if ( nextZ > -8 && nextZ < 9.57 && nextX > -9.8 && nextX < 9.8) {
      horsePosition.x = nextX;
      horsePosition.z = nextZ;
    }
  });

  return null;
}
