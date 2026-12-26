// Start mouse feedback immediately. Wait for a confirmed tap on touch screens
// so swiping the project viewer or scrolling a list doesn't trigger a fill.
export function startButtonFill(event) {
  const { pointerType } = event.nativeEvent;
  if (event.type === 'pointerdown') {
    if (pointerType !== 'mouse' || event.button !== 0) return;
  } else if (pointerType === 'mouse' && event.detail > 0) return;

  const button = event.target.closest('button, a[href], summary');
  if (!button || button.matches(':disabled, [aria-disabled="true"], .skip, .wordmark')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Reading the bounds after removing the flag restarts even a rapid second press.
  button.removeAttribute('data-filling');
  const { left, top, width, height } = button.getBoundingClientRect();
  const keyboard = event.type === 'click' && event.detail === 0;
  const x = keyboard ? width / 2 : event.clientX - left;
  const y = keyboard ? height / 2 : event.clientY - top;
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  button.style.setProperty('--fill-origin', `${x}px ${y}px`);
  button.style.setProperty('--fill-radius', `${Math.ceil(radius)}px`);
  const press = String(event.timeStamp);
  button.dataset.filling = press;

  // Closing a menu or dialog cancels its animation without firing animationend.
  // A cancelled press must never clear the next one on the same control.
  const fill = button.getAnimations().find((animation) => animation.animationName === 'button-ink');
  function clear() {
    if (button.dataset.filling !== press) return;
    delete button.dataset.filling;
    button.style.removeProperty('--fill-origin');
    button.style.removeProperty('--fill-radius');
  }
  if (fill) fill.finished.then(clear, clear);
  else clear();
}
