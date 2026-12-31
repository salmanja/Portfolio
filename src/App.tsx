import { Canvas } from "@react-three/fiber";
// import { Perf } from "r3f-perf";
import { Suspense, useEffect, useState, useRef } from "react";
import { OrbitControls, ScrollControls } from "@react-three/drei";
import { Group, Box3 } from "three";
import PanelContainer from "./UI components/Drawer/PanelContainer";
import NavigationMap from "./UI components/NavigationMap/NavigationMap";
import Horse from "./ThreeD components/Horse/Horse";
import type { StopData } from "./Types/types";
import type { PanelType } from "./UI components/Drawer/PanelContainer";
import ProximityTrigger from "./Logic/ProximityTrigger";
import HorseController from "./Logic/HorseController";
import CameraController from "./Logic/CameraController";
import StableModel from "./ThreeD components/Enviroment/Stable";
import WheeelbarrowModel from "./ThreeD components/Enviroment/Wheelbarrow";
import HayBalesModel from "./ThreeD components/Enviroment/HayBales";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./theme/theme";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const stops: StopData[] = [
  { id: "about", x: -18, z: -8 },
  { id: "skills", x: -8, z: -8 },
  { id: "projects", x: 8, z: -8 },
  { id: "contact", x: 18, z: -8 },
];

function App() {
  const [isActivePanel, setIsActivePanel] = useState<PanelType | null>(null);
  const [isMoving, setIsMoving] = useState(false);
  const horseRef = useRef<Group>(null);
  const pressedKeysRefs = useRef<Set<string>>(new Set());
  
  const hayBoxRef = useRef<Box3 | null>(null);
  const wheelbarrowBoxRef = useRef<Box3 | null>(null);

  const setBoundaryBox = (targetRef: React.RefObject<Box3 | null>, box: Box3) => {
    targetRef.current = box;
  }

  useEffect(() => {
    let timeoutId: number;
    const keyboardKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (keyboardKeys.includes(event.key)) {
        pressedKeysRefs.current.add(event.key);
        clearTimeout(timeoutId);
        setIsMoving(true);
      }
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      pressedKeysRefs.current.delete(event.key);
      clearTimeout(timeoutId);

      if (pressedKeysRefs.current.size === 0) {
        timeoutId = setTimeout(() => {
          setIsMoving(false);
          clearTimeout(timeoutId);
        }, 500);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ThemeProvider theme={theme}>
        <NavigationMap activePanel={isActivePanel} />

        <PanelContainer
          onPanelClose={() => setIsActivePanel(null)}
          isActivePanel={isActivePanel}
        />

        <Canvas dpr={[1, 1.5]}>
          {/* <Perf position="top-right"/> */}
          <ScrollControls pages={4} damping={0.1}>
            <OrbitControls enabled={false} />

            <Suspense fallback={null}>
              {/* <ForestModel /> */}
              <StableModel />
              <Horse ref={horseRef} isMoving={isMoving} />
              <WheeelbarrowModel
                onBoxUpdate={(box) => setBoundaryBox(wheelbarrowBoxRef, box)}
              />
              <HayBalesModel
                onBoxUpdate={(box) => setBoundaryBox(hayBoxRef, box)}
              />
              <HorseController
                keys={pressedKeysRefs}
                horseRef={horseRef}
                hayBoxRef={hayBoxRef}
                wheelbarrowBoxRef={wheelbarrowBoxRef}
              />
              <ProximityTrigger
                horseRef={horseRef}
                stops={stops}
                visitStop={setIsActivePanel}
              />
              <CameraController horseRef={horseRef} />
            </Suspense>

            <hemisphereLight args={["#fff1dc", "#75604b", 1.5]} />

            <pointLight
              position={[0, 7, -5]}
              intensity={80}
              distance={22}
              decay={2}
              color="#fff1dc"
            />

            <pointLight
              position={[0, 7, 5]}
              intensity={80}
              distance={22}
              decay={2}
              color="#fff1dc"
            />
          </ScrollControls>
        </Canvas>
      </ThemeProvider>
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
