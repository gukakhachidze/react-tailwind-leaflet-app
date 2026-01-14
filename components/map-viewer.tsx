'use client';
import { useState, useRef, useEffect } from 'react';
import type React from 'react';

interface MapViewerProps {
  selectedMap: string | null;
}

function EmptyState() {
  return (
    <div className="h-full flex items-center justify-center bg-muted/30">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted-foreground"
          >
            <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
            <path d="M15 5.764v15" />
            <path d="M9 3.236v15" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-medium text-foreground">
            რუკა არ არის მონიშნული
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            აირჩიე მენიუდან რეგიონი
          </p>
        </div>
      </div>
    </div>
  );
}

function InteractiveMap({ imageUrl }: { imageUrl: string }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [clickCoords, setClickCoords] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [initialFitDone, setInitialFitDone] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // მხოლოდ ერთხელ აკეთებს fit ნებისმიერ სურათზე
  useEffect(() => {
    if (!containerRef.current || !imageRef.current || initialFitDone) return;

    const containerWidth = containerRef.current.offsetWidth;
    const containerHeight = containerRef.current.offsetHeight;
    const imageWidth = imageRef.current.naturalWidth;
    const imageHeight = imageRef.current.naturalHeight;

    const scaleX = containerWidth / imageWidth;
    const scaleY = containerHeight / imageHeight;
    const fitScale = Math.min(scaleX, scaleY);

    setScale(fitScale * 3.2);
    setPosition({ x: 0, y: 0 });
    setInitialFitDone(true);
  }, [imageUrl, initialFitDone]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    setScale((prev) => Math.min(Math.max(prev + delta, 0.5), 5));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / scale);
    const y = Math.round((e.clientY - rect.top) / scale);

    setClickCoords({ x, y });
  };

  const handleZoomIn = () => setScale((prev) => Math.min(prev + 0.2, 5));
  const handleZoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.5));
  const handleReset = () => {
    setInitialFitDone(false); // თავიდან ისევ fit ხდება
    setClickCoords(null);
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-muted/30">
      {/* Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          className="w-10 h-10 rounded-lg bg-background border border-border shadow-sm hover:bg-accent transition-colors flex items-center justify-center"
          aria-label="Zoom in"
        >
          <span className="text-lg">+</span>
        </button>
        <button
          onClick={handleZoomOut}
          className="w-10 h-10 rounded-lg bg-background border border-border shadow-sm hover:bg-accent transition-colors flex items-center justify-center"
          aria-label="Zoom out"
        >
          <span className="text-lg">-</span>
        </button>
        <button
          onClick={handleReset}
          className="w-10 h-10 rounded-lg bg-background border border-border shadow-sm hover:bg-accent transition-colors flex items-center justify-center"
          aria-label="Reset view"
        >
          ⟳
        </button>
      </div>

      {/* Coordinates Display */}
      {clickCoords && (
        <div className="absolute top-4 left-4 z-10 bg-background border border-border rounded-lg px-4 py-2 shadow-sm">
          <div className="text-sm font-medium text-foreground">
            Coordinates: ({clickCoords.x}, {clickCoords.y})
          </div>
        </div>
      )}

      {/* Map Container */}
      <div
        ref={containerRef}
        className="h-full w-full cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <div
          style={{
            transform: `translate(${position.x}px, ${position.y}px)`,
            transformOrigin: 'top left',
            display: 'inline-block',
          }}
        >
          <img
            ref={imageRef}
            src={imageUrl || '/placeholder.svg'}
            alt="Map"
            onClick={handleImageClick}
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              maxWidth: '100%',
              maxHeight: '100%',
              width: 'auto',
              height: 'auto',
              userSelect: 'none',
              pointerEvents: 'auto',
            }}
            draggable={false}
          />
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 z-10 bg-background/95 border border-border rounded-lg px-3 py-2 shadow-sm">
        <p className="text-xs text-muted-foreground">
          Click: Get coordinates • Drag: Pan • Scroll: Zoom
        </p>
      </div>
    </div>
  );
}

export default function MapViewer({ selectedMap }: MapViewerProps) {
  if (!selectedMap) return <EmptyState />;
  return <InteractiveMap imageUrl={selectedMap} />;
}
