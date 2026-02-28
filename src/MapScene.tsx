import React, { useMemo, useRef } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, OrthographicCamera, Bounds } from '@react-three/drei';
import {
  BufferGeometry,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  MeshStandardMaterial,
  ShapeGeometry,
  Vector3,
} from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import type { SelectedRoom } from './App';
import type { RoomInfo } from './rooms';

type FloorConfig = {
  id: string;
  label: string;
  file: string;
  height: number;
  rooms?: RoomInfo[];
};

type MapSceneProps = {
  floors: FloorConfig[];
  visibleFloorId: string | 'all';
  onRoomSelected: (room: SelectedRoom) => void;
};

type FloorProps = {
  config: FloorConfig;
  visible: boolean;
  onRoomSelected: (room: SelectedRoom) => void;
  onFocusAt: (point: Vector3) => void;
};

const FLOOR_SCALE = 0.14;
const ROOM_EXTRUDE_HEIGHT = 8;

const Floor: React.FC<FloorProps> = ({
  config,
  visible,
  onRoomSelected,
  onFocusAt,
}) => {
  const url = useMemo(
    () => new URL(config.file, import.meta.url).href,
    [config.file],
  );

  const svgData = useLoader(SVGLoader as any, url) as any;

  const meshes = useMemo(() => {
    const group: {
      geometry: BufferGeometry;
      material: MeshStandardMaterial;
      roomId: string;
      position: Vector3;
      isLabel: boolean;
    }[] = [];

    const isInAnnotationsLayer = (node: SVGElement | undefined): boolean => {
      let current: any = node;
      while (current) {
        const id: string | undefined = current.id;
        const label: string | null =
          typeof current.getAttribute === 'function'
            ? current.getAttribute('inkscape:label')
            : null;
        if (
          (id && id.toLowerCase().includes('annotations')) ||
          (label && label.toLowerCase().includes('annotations'))
        ) {
          return true;
        }
        current = current.parentNode as any;
      }
      return false;
    };

    const getPathStyle = (path: any): { fill?: string; stroke?: string } => {
      const style = (path.userData as any)?.style;
      if (style && typeof style === 'object') return style;
      return {};
    };

    svgData.paths.forEach((path: any, pathIndex: number) => {
      const shapes = SVGLoader.createShapes(path);
      const node = (path.userData as any)?.node as SVGPathElement | undefined;
      const idFromNode = node?.id || node?.getAttribute?.('id') || '';
      const pathStyle = getPathStyle(path);
      const hasFill = !!pathStyle.fill && pathStyle.fill !== 'none';
      const hasStroke = !!pathStyle.stroke && pathStyle.stroke !== 'none';
      // Flat: annotations layer OR fill-only paths (room number glyphs from converted text)
      const isFlatTextLike =
        isInAnnotationsLayer(node) || (hasFill && !hasStroke);

      const baseRoomId = idFromNode || `path-${pathIndex}`;

      shapes.forEach((shape, shapeIndex) => {
        let geometry: BufferGeometry;

        if (isFlatTextLike) {
          // Room numbers / annotations: flat shapes, slightly above floor
          geometry = new ShapeGeometry(shape);
          geometry.rotateX(Math.PI / 2);
        } else {
          // Walls / structural lines: extruded for 2.5D depth
          const extruded = new ExtrudeGeometry(shape, {
            depth: ROOM_EXTRUDE_HEIGHT,
            bevelEnabled: false,
          });
          extruded.rotateX(Math.PI / 2);
          geometry = extruded;
        }

        const color = isFlatTextLike ? new Color('#003865') : new Color('#e0e0e0');
        const material = new MeshStandardMaterial({
          color,
          metalness: 0.1,
          roughness: 0.8,
          side: isFlatTextLike ? DoubleSide : undefined,
        });

        const yOffset = isFlatTextLike ? ROOM_EXTRUDE_HEIGHT + 0.5 : 0;
        const position = new Vector3(0, config.height + yOffset, 0);

        group.push({
          geometry,
          material,
          roomId: `${baseRoomId}-${shapeIndex}`,
          position,
          isLabel: isFlatTextLike,
        });
      });
    });

    return group;
  }, [svgData, config.height]);

  const groupRef = useRef<any>(null);

  if (!visible) {
    return null;
  }

  return (
    <group
      ref={groupRef as any}
      position={[0, config.height, 0]}
      scale={[FLOOR_SCALE, FLOOR_SCALE, FLOOR_SCALE]}
    >
      {meshes.map((m, index) => (
        <mesh
          key={`${m.roomId}-${index}`}
          geometry={m.geometry}
          material={m.material}
          position={m.position}
          // Labels (room numbers) are clickable; walls are visual only
          raycast={m.isLabel ? undefined : (null as any)}
          onClick={
            m.isLabel
              ? (event) => {
                  event.stopPropagation();
                  const groupObj = groupRef.current;
                  if (!groupObj) {
                    onRoomSelected({ floorId: config.id, roomId: m.roomId });
                    onFocusAt(event.point);
                    return;
                  }
                  const localPoint = event.point.clone();
                  groupObj.worldToLocal(localPoint);
                  const svgX = localPoint.x;
                  const svgY = -localPoint.z;
                  const room =
                    config.rooms?.find(
                      (r) =>
                        svgX >= r.x &&
                        svgX <= r.x + r.w &&
                        svgY >= r.y &&
                        svgY <= r.y + r.h,
                    ) ?? null;

                  if (room) {
                    onRoomSelected({
                      floorId: config.id,
                      roomId: room.id,
                      room,
                    });
                  } else {
                    onRoomSelected({ floorId: config.id, roomId: m.roomId });
                  }

                  onFocusAt(event.point);
                }
              : undefined
          }
        />
      ))}
      {/* Clickable room planes (hit areas) — rendered after meshes so they receive click first */}
      {config.rooms?.map((room) => {
        const cx = room.x + room.w / 2;
        const cy = room.y + room.h / 2;
        return (
          <mesh
            key={`room-${room.id}`}
            position={[cx, ROOM_EXTRUDE_HEIGHT + 1, -cy]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(event) => {
              event.stopPropagation();
              onRoomSelected({
                floorId: config.id,
                roomId: room.id,
                room,
              });
              onFocusAt(event.point);
            }}
          >
            <planeGeometry args={[room.w, room.h]} />
            <meshBasicMaterial
              color="#0064b1"
              transparent
              opacity={0}
              depthWrite={false}
              side={DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const MapScene: React.FC<MapSceneProps> = ({
  floors,
  visibleFloorId,
  onRoomSelected,
}) => {
  const controlsRef = useRef<any>(null);

  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true }}
      shadows
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#e8eef4']} />

      <OrthographicCamera
        makeDefault
        position={[28, 22, 28]}
        zoom={42}
        near={0.01}
        far={8000}
      />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[20, 40, 20]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight
        position={[-12, 25, -10]}
        intensity={0.4}
        color="#b8d0ff"
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.1}
        rotateSpeed={0.5}
        zoomSpeed={1.1}
        panSpeed={0.9}
        minPolarAngle={Math.PI / 10}
        maxPolarAngle={Math.PI / 2.2}
      />

      <Bounds key={visibleFloorId} fit clip observe margin={1.15}>
        <group>
          {floors.map((floor) => (
            <Floor
              key={floor.id}
              config={floor}
              visible={visibleFloorId === 'all' || visibleFloorId === floor.id}
              onRoomSelected={onRoomSelected}
              onFocusAt={(point) => {
                if (controlsRef.current) {
                  controlsRef.current.target.copy(point);
                  controlsRef.current.update();
                }
              }}
            />
          ))}
        </group>
      </Bounds>
    </Canvas>
  );
};

