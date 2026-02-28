import React, { useState, Suspense, useCallback, useEffect } from 'react';
import { MapScene } from './MapScene';
import LoadingScreen from './LoadingScreen';
import { FLOOR_ROOMS } from './rooms';
import type { RoomInfo } from './rooms';
import { ROOM_TYPES } from './rooms';

const floors = [
  { id: 'ERB1', label: 'Floor 1', file: '../ERB1.svg', height: 0, rooms: FLOOR_ROOMS.ERB1 },
  { id: 'ERB2', label: 'Floor 2', file: '../ERB2.svg', height: 30, rooms: FLOOR_ROOMS.ERB2 },
  { id: 'ERB3', label: 'Floor 3', file: '../ERB3.svg', height: 60, rooms: FLOOR_ROOMS.ERB3 },
];

export type SelectedRoom = {
  floorId: string;
  roomId: string;
  room?: RoomInfo;
} | null;

type LoadingPhase = 'loading' | 'exiting' | 'done';

const App: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState<SelectedRoom>(null);
  const [visibleFloorId, setVisibleFloorId] = useState<string | 'all'>('all');
  const [loadingPhase, setLoadingPhase] = useState<LoadingPhase>('loading');

  const handleLoadComplete = useCallback(() => {
    setLoadingPhase('exiting');
  }, []);

  useEffect(() => {
    if (loadingPhase !== 'exiting') return;
    const t = setTimeout(() => setLoadingPhase('done'), 500);
    return () => clearTimeout(t);
  }, [loadingPhase]);

  const handleRoomSelected = (room: SelectedRoom) => {
    if (!room) {
      setSelectedRoom(null);
      setVisibleFloorId('all');
      return;
    }

    setSelectedRoom(room);
    setVisibleFloorId(room.floorId);
  };

  const showLoadingOverlay = loadingPhase === 'loading' || loadingPhase === 'exiting';

  return (
    <div className="app-root">
      {showLoadingOverlay && (
        <LoadingScreen
          onComplete={handleLoadComplete}
          exiting={loadingPhase === 'exiting'}
          duration={2200}
        />
      )}
      <header className="app-header">
        <h1>ERB 2.5D Map</h1>
        <div className="toolbar">
          <span className="toolbar-label">Floors:</span>
          <button
            className={visibleFloorId === 'all' ? 'active' : ''}
            onClick={() => setVisibleFloorId('all')}
          >
            All
          </button>
          {floors.map((f) => (
            <button
              key={f.id}
              className={visibleFloorId === f.id ? 'active' : ''}
              onClick={() => setVisibleFloorId(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="selection">
          {selectedRoom ? (
            (() => {
              const room =
                selectedRoom.room ??
                floors
                  .find((f) => f.id === selectedRoom.floorId)
                  ?.rooms?.find((r) => r.id === selectedRoom.roomId);
              return (
                <>
                  <span className="selection-label">Selected:</span>
                  {room && (
                    <span className="selection-value">
                      {room.name} ({room.id})
                    </span>
                  )}
                </>
              );
            })()
          ) : (
            <span className="selection-placeholder">Click a room to see details.</span>
          )}
        </div>
      </header>
      {selectedRoom?.room && (
        <aside className="room-panel">
          <div className="room-panel-bar" style={{ borderColor: ROOM_TYPES[selectedRoom.room.type]?.color || '#0064b1' }} />
          <div className="room-panel-inner">
            <div className="room-panel-header">
              <h2 className="room-panel-title">{selectedRoom.room.name}</h2>
              <span className="room-panel-type" style={{ background: ROOM_TYPES[selectedRoom.room.type]?.color || '#0064b1' }}>
                {ROOM_TYPES[selectedRoom.room.type]?.label ?? selectedRoom.room.type}
              </span>
              <span className="room-panel-id">{selectedRoom.room.id}</span>
            </div>
            <div className="room-panel-meta">
              <span>~{Math.round(selectedRoom.room.w * selectedRoom.room.h * 0.14)} sq ft</span>
              <span>{selectedRoom.floorId} · {selectedRoom.room.id}</span>
            </div>
            <button type="button" className="room-panel-close" onClick={() => handleRoomSelected(null)} aria-label="Close">
              ×
            </button>
          </div>
        </aside>
      )}
      <main className="app-main">
        <div className="app-main-inner">
          <Suspense fallback={<div className="app-map-placeholder" />}>
            <MapScene
              floors={floors}
              visibleFloorId={visibleFloorId}
              onRoomSelected={handleRoomSelected}
            />
          </Suspense>
        </div>
      </main>
    </div>
  );
};

export default App;

