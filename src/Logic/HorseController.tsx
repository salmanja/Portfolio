import { useFrame } from "@react-three/fiber";
import { Box3, Vector3 } from "three";
import type { HorseControllerProps } from "../Types/types";

export default function HorseController({
  keys,
  horseRef,
  hayBoxRef,
  wheelbarrowBoxRef,
}: HorseControllerProps) {
  const horseBox = new Box3();
  const horseBoxOffset = new Vector3(); 

  useFrame((_state, delta) => {
    if (!horseRef.current || !hayBoxRef.current || !wheelbarrowBoxRef.current)
      return;

    const horsePosition = horseRef.current.position;
    const horseRotation = horseRef.current.rotation;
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

    if (nextX === horsePosition.x && nextZ === horsePosition.y) return;

    const differenceX = nextX - horsePosition.x;
    const differenceZ = nextZ - horsePosition.z;

    horseBoxOffset.set(differenceX, 0 ,differenceZ); 

    horseBox
      .setFromObject(horseRef.current)
      .translate(horseBoxOffset);

    const horseMinX = horseBox.min.x;
    const horseMaxX = horseBox.max.x;
    const horseMinZ = horseBox.min.z;
    const horseMaxZ = horseBox.max.z;

    const hayMinX = hayBoxRef.current.min.x;
    const hayMaxX = hayBoxRef.current.max.x;
    const hayMinZ = hayBoxRef.current.min.z;
    const hayMaxZ = hayBoxRef.current.max.z;

    const wheelbarrowMinX = wheelbarrowBoxRef.current.min.x;
    const wheelbarrowMaxX = wheelbarrowBoxRef.current.max.x;
    const wheelbarrowMinZ = wheelbarrowBoxRef.current.min.z;
    const wheelbarrowMaxZ = wheelbarrowBoxRef.current.max.z;

    const insideStable =
      nextZ > -8 && nextZ < 9.57 && nextX > -9.8 && nextX < 9.8;
    const collideHay =
      horseMaxX > hayMinX &&
      horseMinX < hayMaxX &&
      horseMaxZ > hayMinZ &&
      horseMinZ < hayMaxZ;
    const collideWheelbarrow =
      horseMaxX > wheelbarrowMinX &&
      horseMinX < wheelbarrowMaxX &&
      horseMaxZ > wheelbarrowMinZ &&
      horseMinZ < wheelbarrowMaxZ;

    if (insideStable && !collideHay && !collideWheelbarrow) {
      horsePosition.x = nextX;
      horsePosition.z = nextZ;
    }
  });

  return null;
}
