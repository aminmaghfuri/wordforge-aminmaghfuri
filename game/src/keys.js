// Keyboard and pointer input, delivered as calls, not polled: number keys and clicks
// tap a tile, Space or Enter confirms, P pauses. The caller supplies the hooks and
// the way from screen pixels to the playfield's logical points.

export function createInput(canvas, hooks) {
  function tapAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const point = hooks.toLogical(clientX - rect.left, clientY - rect.top);
    if (point === null) return;
    const tile = hooks.tileAt(point.x, point.y);
    if (tile >= 0) hooks.onTap(tile);
  }

  function onKeyDown(event) {
    if (event.repeat) return;
    const key = event.key;
    if (key >= '1' && key <= '8') {
      hooks.onTap(Number(key) - 1);
      event.preventDefault();
    } else if (key === ' ' || key === 'Enter') {
      hooks.onConfirm();
      event.preventDefault();
    } else if (key === 'p' || key === 'P' || key === 'Escape') {
      hooks.onPause();
    }
  }

  function onPointerDown(event) {
    tapAt(event.clientX, event.clientY);
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);

  return {
    detach() {
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}
