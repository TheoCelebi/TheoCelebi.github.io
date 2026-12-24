import { isStill } from './walker.js';

/**
 * Prendre Pâté et le porter, à la souris ou au doigt.
 * Un clic court reste un clic. Il se laisse prendre dès qu'on le tire, ou après un court appui.
 * Au doigt, un geste vertical rapide continue de faire défiler la page.
 *
 * Safari sur iPhone interrompt un geste après un appui long. Les gestes du navigateur sont donc
 * coupés sur lui (touchstart), et ce fichier refait ceux qu'il faut : toucher et faire défiler.
 */
const PRESS = 200; // ms d'appui avant qu'il se laisse prendre sans bouger
const PULL = 6; // px
const GRAVITY = 2600; // px/s²
const THROW = 900; // px/s : au-delà, c'est un lancer
const MAX_SPEED = 1700;
const SHAKE_SPEED = 650;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/** `on` reçoit grab(), move(), shake(), drop() et land(lancé). */
export function createCarry(button, walker, on) {
  let press = null; // appui en cours, pas encore une prise
  let phase = 'free'; // free, held, falling
  let skipClick = false;
  let frame = 0;
  let last = 0;
  let landing;
  let hand = { x: 0, y: 0 };
  let previous = hand;
  let grip = { x: 0, y: 0 }; // où la main le tient
  let slip = { x: 0, y: 0 }; // écart entre l'appui et la prise, vite rattrapé
  let speed = { x: 0, y: 0 };
  let swing = { angle: 0, speed: 0, side: 1 };
  let thrown = false;
  let bounced = false;
  let turns = [];
  let heading = 0;

  function run(next) {
    phase = next;
    walker.setCarried(next);
    cancelAnimationFrame(frame);
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function grab() {
    const { pointerId, touch } = press;
    clearTimeout(press.timer);
    clearTimeout(landing);
    const box = walker.box();
    // La souris le tient par la pointe. Le doigt le cacherait : il se tient debout dessus.
    grip = touch ? { x: box.width / 2, y: box.height + 14 } : { x: box.width * 0.5, y: box.height * 0.07 };
    slip = { x: hand.x - box.left - grip.x, y: hand.y - box.top - grip.y };
    swing = { angle: 0, speed: 0, side: touch ? -1 : 1 };
    speed = { x: 0, y: 0 };
    previous = hand;
    turns = [];
    skipClick = true;
    press = { pointerId, touch, held: true };
    button.style.setProperty('--grip', touch ? '100%' : '7%');
    run('held');
    on.grab();
  }

  function drop() {
    on.drop();
    thrown = Math.hypot(speed.x, speed.y) > THROW;
    bounced = false;
    if (isStill()) {
      finish();
      return;
    }
    speed = { x: clamp(speed.x, -MAX_SPEED, MAX_SPEED), y: clamp(speed.y, -MAX_SPEED, MAX_SPEED) };
    run('falling');
  }

  function finish() {
    cancelAnimationFrame(frame);
    phase = 'free';
    walker.setCarried(null);
    walker.moveTo(walker.position(), { instant: true });
    button.style.removeProperty('--swing');
    on.move();
    if (!isStill()) {
      walker.setCarried('landed');
    }
    landing = setTimeout(() => {
      walker.setCarried(null);
      on.land(thrown);
    }, 420);
  }

  /** Il pend au bout de la main : le balancement suit la vitesse avec un temps de retard. */
  function sway(seconds) {
    if (isStill()) {
      return;
    }
    const pull = phase === 'held' ? clamp(speed.x * 0.045, -58, 58) * swing.side : 0;
    swing.speed += ((pull - swing.angle) * 150 - swing.speed * 9) * seconds;
    swing.angle += swing.speed * seconds;
    button.style.setProperty('--swing', `${swing.angle.toFixed(1)}deg`);
  }

  function watchShake(now) {
    if (Math.abs(speed.x) < SHAKE_SPEED || Math.sign(speed.x) === heading) {
      return;
    }
    heading = Math.sign(speed.x);
    turns = [...turns.filter((time) => now - time < 1300), now];
    if (turns.length >= 5) {
      turns = [];
      on.shake();
    }
  }

  function hold(seconds, now) {
    const smooth = Math.min(1, seconds * 20);
    speed.x += ((hand.x - previous.x) / seconds - speed.x) * smooth;
    speed.y += ((hand.y - previous.y) / seconds - speed.y) * smooth;
    previous = hand;
    if (!isStill()) {
      const rest = Math.exp(-14 * seconds);
      slip = { x: slip.x * rest, y: slip.y * rest };
    }
    const { width } = walker.box();
    walker.putAt(
      clamp(hand.x - grip.x - slip.x, 0, document.documentElement.clientWidth - width),
      clamp(hand.y - grip.y - slip.y, 0, walker.floor()),
    );
    watchShake(now);
  }

  /** Vrai quand il a touché le sol pour de bon. */
  function fall(seconds) {
    const { left, top } = walker.box();
    const { min, max } = walker.range();
    const floor = walker.floor();
    speed.y += GRAVITY * seconds;
    let x = left + speed.x * seconds;
    let y = top + speed.y * seconds;
    if (x < min || x > max) {
      x = clamp(x, min, max);
      speed.x *= -0.5;
    }
    if (y < 0) {
      y = 0;
      speed.y = Math.abs(speed.y) * 0.3;
    }
    const down = y >= floor;
    walker.putAt(x, Math.min(y, floor));
    if (down && speed.y > 900 && !bounced) {
      bounced = true;
      speed = { x: speed.x * 0.5, y: speed.y * -0.32 };
      return false;
    }
    return down;
  }

  function tick(now) {
    const seconds = clamp((now - last) / 1000, 0.004, 0.034);
    last = now;
    sway(seconds);
    if (phase === 'held') {
      hold(seconds, now);
    } else if (fall(seconds)) {
      finish();
      return;
    }
    on.move();
    frame = requestAnimationFrame(tick);
  }

  function onPointerDown(event) {
    if (press || !event.isPrimary || event.button !== 0) {
      return;
    }
    skipClick = false;
    hand = { x: event.clientX, y: event.clientY };
    button.setPointerCapture(event.pointerId);
    press = {
      pointerId: event.pointerId,
      touch: event.pointerType === 'touch',
      from: hand,
      time: event.timeStamp,
      timer: setTimeout(grab, PRESS),
    };
    if (phase === 'falling') {
      // Rattrapé au vol.
      grab();
    } else {
      walker.moveTo(walker.position(), { instant: true });
    }
  }

  /** Le doigt est parti vers le haut ou le bas : c'est la page qu'il voulait bouger. */
  function scrollPage(event) {
    const { scroll } = press;
    const moved = scroll.y - event.clientY;
    const elapsed = Math.max(event.timeStamp - scroll.time, 1);
    scroll.speed += (moved / elapsed - scroll.speed) * 0.4;
    scroll.y = event.clientY;
    scroll.time = event.timeStamp;
    window.scrollBy({ top: moved, behavior: 'instant' });
  }

  function onPointerMove(event) {
    if (event.pointerId !== press?.pointerId) {
      return;
    }
    hand = { x: event.clientX, y: event.clientY };
    if (press.held) {
      return;
    }
    if (press.scroll) {
      scrollPage(event);
      return;
    }
    const dx = Math.abs(hand.x - press.from.x);
    const dy = Math.abs(hand.y - press.from.y);
    if (press.touch && dy > PULL && dy >= dx) {
      clearTimeout(press.timer);
      press.scroll = { y: press.from.y, time: press.time, speed: 0 };
      scrollPage(event);
    } else if (Math.hypot(dx, dy) > PULL) {
      grab();
    }
  }

  function onPointerEnd(event) {
    if (event.pointerId !== press?.pointerId) {
      return;
    }
    const { held, touch, scroll, timer } = press;
    clearTimeout(timer);
    press = null;
    if (held) {
      drop();
    } else if (scroll) {
      // La page finit sur sa lancée.
      if (Math.abs(scroll.speed) > 0.2 && !isStill()) {
        window.scrollBy({ top: scroll.speed * 340, behavior: 'smooth' });
      }
    } else if (touch && event.type === 'pointerup') {
      button.click();
    }
  }

  // Le relâcher d'une prise n'est pas un clic. Au clavier (detail vaut 0), tout clic compte.
  function onClick(event) {
    if (skipClick && event.detail > 0) {
      event.stopPropagation();
    }
    skipClick = false;
  }
  const onTouchStart = (event) => event.cancelable && event.preventDefault();
  // Sur téléphone, un appui long ouvre un menu.
  function onContextMenu(event) {
    if (press?.touch) {
      event.preventDefault();
    }
  }

  const listeners = [
    ['pointerdown', onPointerDown],
    ['pointermove', onPointerMove],
    ['pointerup', onPointerEnd],
    ['pointercancel', onPointerEnd],
    ['lostpointercapture', onPointerEnd],
    ['click', onClick],
    ['contextmenu', onContextMenu],
    ['touchstart', onTouchStart, { passive: false }],
  ];
  listeners.forEach(([type, listener, options]) => button.addEventListener(type, listener, options));

  return {
    destroy() {
      cancelAnimationFrame(frame);
      clearTimeout(press?.timer);
      clearTimeout(landing);
      walker.setCarried(null);
      listeners.forEach(([type, listener, options]) => button.removeEventListener(type, listener, options));
    },
  };
}
