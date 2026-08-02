/**
 * Utility functions for touch/mouse swipe physics and formatting.
 */

export interface DragState {
  deltaX: number;
  deltaY: number;
  rotation: number;
  action: 'like' | 'dislike' | 'skip' | null;
  opacityBadge: number;
}

const SWIPE_THRESHOLD_X = 100;
const SWIPE_THRESHOLD_Y = 80;

export function calculateDragState(deltaX: number, deltaY: number): DragState {
  // Max rotation angle in degrees
  const rotation = Math.min(Math.max((deltaX / 15), -20), 20);

  let action: 'like' | 'dislike' | 'skip' | null = null;
  let opacityBadge = 0;

  if (deltaY < -SWIPE_THRESHOLD_Y && Math.abs(deltaY) > Math.abs(deltaX)) {
    action = 'skip';
    opacityBadge = Math.min(Math.abs(deltaY) / SWIPE_THRESHOLD_Y, 1);
  } else if (deltaX > SWIPE_THRESHOLD_X / 2) {
    action = 'like';
    opacityBadge = Math.min(deltaX / SWIPE_THRESHOLD_X, 1);
  } else if (deltaX < -SWIPE_THRESHOLD_X / 2) {
    action = 'dislike';
    opacityBadge = Math.min(Math.abs(deltaX) / SWIPE_THRESHOLD_X, 1);
  }

  return {
    deltaX,
    deltaY,
    rotation,
    action,
    opacityBadge,
  };
}

export function formatRuntime(minutes: number): string {
  if (!minutes) return '2h 0m';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs}h ${mins}m`;
}

export function formatConfidencePercent(confidence: number): number {
  return Math.min(100, Math.max(0, Math.round(confidence * 100)));
}
