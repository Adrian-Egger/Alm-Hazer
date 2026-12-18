// Mausbindung nur während der Fahrt. Windows- und Browserkurzbefehle bleiben frei.
export function setupRideFocus({ riding, clearInput, turn, sound, garage, toast }) {
  const canvas = document.getElementById('c');
  const pause = document.getElementById('ridePause');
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
    if (!locked()) turn(0, true);
  });
  document.addEventListener('mousemove', e => {
    if (driving() && locked() && e.movementX) turn(e.movementX);
  });
  document.addEventListener('contextmenu', e => {
    if (riding() || e.target === canvas) e.preventDefault();
  });
  document.addEventListener('mousedown', e => {
    if (e.button === 2 && riding()) e.preventDefault();
  });

  function pauseRide() {
    clearInput();
    if (!driving()) return;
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
    get paused() { return pause.open; },
    get locked() { return locked(); },
    start() {
      canvas.focus({preventScroll: true});
      if (navigator.userActivation?.isActive !== false) lock();
    },
    stop() {
      unlock();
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
