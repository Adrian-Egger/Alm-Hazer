// Mausbindung nur während der Fahrt. Windows- und Browserkurzbefehle bleiben frei.
export function setupRideFocus({ riding, clearInput, drawOverview, sound, garage, toast }) {
  const canvas = document.getElementById('c');
  const pause = document.getElementById('ridePause');
  const map = document.getElementById('worldMap');
  const button = document.getElementById('mouseLock');
  const available = !!canvas.requestPointerLock && !matchMedia('(pointer:coarse)').matches;
  const locked = () => document.pointerLockElement === canvas;
  const driving = () => riding() && !pause.open;
  let pending = false, wanted = false;
  button.hidden = !available;

  function lockFailed() {
    if (!pending) return;
    pending = false;
    if (driving() && wanted) toast('Maus frei. Mit L oder dem Shiftlock-Button erneut versuchen.');
  }
  function lock() {
    if (!available || !driving() || pending || locked()) return;
    wanted = true;
    canvas.focus({preventScroll: true});
    pending = true;
    try {
      // Ältere Browser melden den Fehler nur über pointerlockerror.
      canvas.requestPointerLock()?.catch(lockFailed);
    } catch { lockFailed(); }
  }
  function release() {
    if (locked()) document.exitPointerLock();
    document.body.classList.remove('mouseLocked');
  }
  function unlock() {
    wanted = false;
    release();
  }
  function toggle() {
    if (locked() || pending) unlock();
    else lock();
  }
  button.onclick = toggle;
  document.addEventListener('pointerlockerror', lockFailed);
  document.addEventListener('pointerlockchange', () => {
    pending = false;
    if (locked() && (!wanted || !driving())) return release();
    document.body.classList.toggle('mouseLocked', locked());
  });
  document.addEventListener('contextmenu', e => {
    if (riding() || e.target === canvas) e.preventDefault();
  });
  document.addEventListener('mousedown', e => {
    if (e.button === 2 && riding()) e.preventDefault();
  });

  // Während der Kartenpause bleiben die aktuelle Fahrposition und die
  // Mausbindung erhalten. Keyup bleibt aktiv, damit keine Taste hängen bleibt.
  function showMap() {
    if (!driving() || map.open) return;
    map.showModal();
    drawOverview();
    sound.ac?.suspend().catch(() => {});
  }
  function hideMap() {
    if (!map.open) return;
    map.close();
    canvas.focus({preventScroll: true});
    sound.ac?.resume().catch(() => {});
  }
  document.getElementById('openMap').onclick = showMap;
  // Minikarte antippen oeffnet die grosse Karte
  const mini = document.getElementById('map'); mini.style.pointerEvents = 'auto'; mini.style.cursor = 'pointer'; mini.title = 'Karte öffnen (M)'; mini.onclick = () => { if (riding()) showMap(); };
  document.getElementById('closeMap').onclick = hideMap;
  map.addEventListener('cancel', e => { e.preventDefault(); hideMap(); });
  window.addEventListener('resize', () => { if (map.open) drawOverview(); });

  function pauseRide() {
    clearInput();
    if (!driving()) return;
    if (map.open) map.close();
    pause.showModal();
    release();
    sound.ac?.suspend().catch(() => {});
  }
  function closePause() {
    if (!pause.open) return;
    pause.close();
    sound.ac?.resume().catch(() => {});
  }
  window.addEventListener('blur', pauseRide);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseRide();
  });
  document.getElementById('continueRide').onclick = () => {
    closePause();
    canvas.focus({preventScroll: true});
    if (wanted) lock();
  };
  document.getElementById('pauseGarage').onclick = garage;
  pause.addEventListener('cancel', e => { e.preventDefault(); garage(); });

  return {
    get paused() { return pause.open || map.open; },
    start() {
      canvas.focus({preventScroll: true});
      if (navigator.userActivation?.isActive !== false) lock();
    },
    stop() {
      unlock();
      hideMap();
      closePause();
      clearInput();
    },
    handleKey(e) {
      if (!riding()) return false;
      if (pause.open) {
        if (e.code === 'KeyP' && !e.repeat) garage();
        return true;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return false;
      if (e.code === 'KeyM') {
        e.preventDefault();
        if (!e.repeat) map.open ? hideMap() : showMap();
        return true;
      }
      if (map.open) {
        if (e.code === 'KeyP' && !e.repeat) garage();
        if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
        return true;
      }
      if (e.code === 'Tab') {
        e.preventDefault();
        return true;
      }
      if (e.code === 'KeyL' && available) {
        if (!e.repeat) toggle();
        return true;
      }
      if (e.code === 'Escape' && (locked() || pending)) {
        unlock();
        return true;
      }
      return false;
    }
  };
}
