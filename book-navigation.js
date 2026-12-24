// Include phones held sideways, even when the viewport is wider than a tablet.
const singlePage = window.matchMedia(
  "(max-width: 820px), (max-height: 500px) and (pointer: coarse)"
);

function enablePageTurns(book, turn) {
  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") turn(1);
    if (event.key === "ArrowLeft") turn(-1);
  });

  // Leave vertical scrolling and pinch zoom to the browser.
  let start;
  book.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });

  book.addEventListener("touchend", event => {
    if (!start) return;
    const dx = start.clientX - event.changedTouches[0].clientX;
    const dy = start.clientY - event.changedTouches[0].clientY;
    start = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      turn(dx > 0 ? 1 : -1);
    }
  }, { passive: true });
}
