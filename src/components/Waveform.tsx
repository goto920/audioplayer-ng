import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface WaveformProps {
  peaks: number[];
  currentTime: number;
  duration: number;
  loopA: number;
  loopB: number;
  isLoopEnabled: boolean;
  onSeek: (time: number) => void;
}

export const Waveform: React.FC<WaveformProps> = ({
  peaks,
  currentTime,
  duration,
  loopA,
  loopB,
  isLoopEnabled,
  onSeek,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const [zoom, setZoom] = useState<number>(1);
  const baseWidth = 500;
  const currentWidth = baseWidth * zoom;

  // 波形描画
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || peaks.length === 0 || duration === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Retinaディスプレイ対応 (2倍解像度)
    const scale = zoom > 8 ? 1 : 1.5;
    canvas.width = Math.min(currentWidth * scale, 16000);
    canvas.height = 160;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // 1. A-B ループ区間の背景ハイライト (Canvas幅に対する完全比率)
    if (isLoopEnabled && loopB > loopA) {
      const aX = (loopA / duration) * width;
      const bX = (loopB / duration) * width;
      ctx.fillStyle = 'rgba(99, 102, 241, 0.25)';
      ctx.fillRect(aX, 0, bX - aX, height);
      ctx.fillStyle = 'rgba(129, 140, 248, 0.9)';
      ctx.fillRect(aX, 0, 2, height);
      ctx.fillRect(bX - 2, 0, 2, height);
    }

    // 2. 波形バーの描画 (前の角丸デザインを復元！)
    const barWidth = width / peaks.length;
    // ★ 最低でも 1px を確保 (0px にならない！)
    const renderBarWidth = Math.max(1, Math.min(barWidth * 0.75, 4));

    for (let i = 0; i < peaks.length; i++) {
      const barHeight = Math.max(2, peaks[i] * (height * 0.88));
      const x = i * barWidth;
      const y = (height - barHeight) / 2;

      ctx.fillStyle = '#64748b'; // slate-500

      const radius = renderBarWidth > 2 ? 1 : 0.5;
      ctx.beginPath();
      ctx.roundRect(x, y, renderBarWidth, barHeight, radius);
      ctx.fill();
    }
  }, [peaks, duration, loopA, loopB, isLoopEnabled, zoom, currentWidth]);

  // 再生ヘッド追従スクロール
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || zoom === 1 || duration === 0 || isDraggingRef.current) return;
    const playProgress = currentTime / duration;
    const cursorX = playProgress * currentWidth;
    const containerWidth = container.clientWidth;

    container.scrollLeft = cursorX - containerWidth / 2;
  }, [currentTime, duration, zoom, currentWidth]);

  // シーク処理
  const handleSeekFromEvent = useCallback((clientX: number) => {
    const container = scrollContainerRef.current;
    if (!container || duration === 0) return;

    const rect = container.getBoundingClientRect();
    const clickX = clientX - rect.left + container.scrollLeft;
    let targetTime = (clickX / currentWidth) * duration;

    if (isLoopEnabled) {
      targetTime = Math.max(loopA, Math.min(targetTime, loopB));
    } else {
      targetTime = Math.max(0, Math.min(targetTime, duration));
    }

    onSeek(targetTime);

    if (zoom > 1) {
      if (clientX < rect.left + 40) container.scrollLeft -= 20;
      else if (clientX > rect.right - 40) container.scrollLeft += 20;
    }
  }, [duration, isLoopEnabled, loopA, loopB, onSeek, zoom, currentWidth]);

  const handleStartDrag = (clientX: number) => {
    isDraggingRef.current = true;
    handleSeekFromEvent(clientX);

    const onMouseMove = (e: MouseEvent) => {
      if (isDraggingRef.current) handleSeekFromEvent(e.clientX);
    };
    const onMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const zoomIn = () => setZoom((prev) => Math.min(prev * 2, 32));
  const zoomOut = () => setZoom((prev) => Math.max(prev / 2, 1));
  const zoomReset = () => setZoom(1);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {/* ズームヘッダー */}
      <div className="flex justify-between items-center px-1 text-xs text-slate-400">
        <span className="font-semibold text-[11px] text-slate-300">
          Waveform {zoom > 1 && `(${zoom}x Zoom)`}
        </span>
        <div className="flex items-center gap-1 bg-slate-900/80 p-0.5 rounded-lg border border-slate-700/60">
          <button onClick={zoomOut} disabled={zoom <= 1} className="p-1 hover:bg-slate-700 rounded disabled:opacity-30 transition" title="縮小">
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[10px] w-7 text-center font-bold text-indigo-300">{zoom}x</span>
          <button onClick={zoomIn} disabled={zoom >= 32} className="p-1 hover:bg-slate-700 rounded disabled:opacity-30 transition" title="拡大">
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          {zoom > 1 && (
            <button onClick={zoomReset} className="p-1 hover:bg-slate-700 rounded text-slate-400 transition" title="リセット">
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* スクロール領域 */}
      <div className="relative w-full h-20 bg-slate-900/90 rounded-xl border border-slate-700/80 overflow-hidden select-none">
        <div
          ref={scrollContainerRef}
          className="w-full h-full overflow-x-auto overflow-y-hidden cursor-pointer"
          onMouseDown={(e) => handleStartDrag(e.clientX)}
          onTouchStart={(e) => { isDraggingRef.current = true; handleSeekFromEvent(e.touches[0].clientX); }}
          onTouchMove={(e) => { if (isDraggingRef.current) handleSeekFromEvent(e.touches[0].clientX); }}
          onTouchEnd={() => { isDraggingRef.current = false; }}
        >
          <div style={{ width: `${currentWidth}px`, height: '100%', position: 'relative' }}>
            <canvas
              ref={canvasRef}
              height={160}
              className="block pointer-events-none"
              style={{ width: `${currentWidth}px`, height: '100%' }}
            />
            {/* 赤線: 波形全体の幅に対する正確なパーセンテージで配置 */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-rose-500 pointer-events-none z-10"
              style={{
                left: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
                transform: 'translateX(-50%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
