/**
 * La marche de Pâté. Il vit sur le bord bas de l'écran, ou sur le trait du pied de page quand
 * celui-ci est visible. Le déplacement est une transition CSS : rien ne se calcule en chemin.
 */
const MARGIN = 12;
const WALK = 190; // pixels par seconde
const RUN = 460;
const FAR = 620; // au-delà, il court

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

export function isStill() {
  return (
    document.documentElement.dataset.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** `root` suit la hauteur du sol, `body` avance de gauche à droite. */
export function createWalker(root, body) {
  let lift = 0;
  let stopTimer;
  let paceTimer;
  // Dans la main du visiteur, ou en train de tomber : il ne décide plus où il va (voir carry.js).
  let carried = false;

  const width = () => body.offsetWidth;
  const height = () => body.offsetHeight;
  const range = () => ({ min: MARGIN, max: document.documentElement.clientWidth - width() - MARGIN });
  const position = () => new DOMMatrixReadOnly(getComputedStyle(body).transform).m41;

  function stop() {
    delete body.dataset.gait;
  }

  /** Haut de son corps, en pixels depuis le haut de l'écran, quand il est debout sur le sol. */
  const floor = () => root.getBoundingClientRect().bottom - height();

  function moveTo(x, { instant = isStill() } = {}) {
    if (carried) {
      return;
    }
    const { min, max } = range();
    const goal = clamp(x, min, max);
    const distance = Math.abs(goal - position());
    if (distance < 6 && !instant) {
      return;
    }
    clearTimeout(stopTimer);
    if (instant) {
      body.style.transition = 'none';
      stop();
    } else {
      const running = distance > FAR;
      const seconds = distance / (running ? RUN : WALK);
      body.dataset.face = goal < position() ? 'left' : 'right';
      body.dataset.gait = running ? 'run' : 'walk';
      body.style.transition = `transform ${seconds.toFixed(2)}s linear`;
      stopTimer = setTimeout(stop, seconds * 1000);
    }
    body.style.transform = `translateX(${Math.round(goal)}px)`;
  }

  /** Vrai si, posé en x, il ne cache aucun lien ni bouton. */
  function isFree(x) {
    const bottom = root.getBoundingClientRect().bottom;
    const box = { left: x, right: x + width(), top: bottom - height(), bottom: bottom - 1 };
    for (const px of [box.left + 4, (box.left + box.right) / 2, box.right - 4]) {
      for (const py of [box.top + 4, (box.top + box.bottom) / 2, box.bottom - 3]) {
        const hit = document
          .elementsFromPoint(px, py)
          .map((node) => (root.contains(node) ? null : node.closest('a, button, input, summary, video')))
          .find(Boolean);
        // Une carte entière est cliquable par le lien de son titre : seul le titre compte.
        const covered = [...(hit?.getClientRects() ?? [])].some(
          (r) => r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top,
        );
        if (covered) {
          return false;
        }
      }
    }
    return true;
  }

  /** La place libre la plus proche de x. */
  function freeSpot(x) {
    const { min, max } = range();
    const step = width() + 8;
    for (let i = 0; i < 9; i += 1) {
      for (const side of i === 0 ? [0] : [1, -1]) {
        const candidate = x + side * i * step;
        if (candidate >= min && candidate <= max && isFree(candidate)) {
          return candidate;
        }
      }
    }
    return x;
  }

  return {
    position,
    width,
    range,
    moveTo,
    floor,
    box: () => body.getBoundingClientRect(),
    isMoving: () => Boolean(body.dataset.gait),
    isCarried: () => carried,
    /** « held », « falling », « landed » ou null. */
    setCarried(state) {
      carried = state === 'held' || state === 'falling';
      if (state) {
        root.dataset.carried = state;
      } else {
        delete root.dataset.carried;
      }
      if (carried) {
        clearTimeout(stopTimer);
        stop();
        body.style.transition = 'none';
      }
    },
    /** Le place n'importe où à l'écran. */
    putAt(left, top) {
      body.style.transform = `translate(${left.toFixed(1)}px, ${(top - floor()).toFixed(1)}px)`;
    },
    walkNear: (x) => moveTo(freeSpot(clamp(x, range().min, range().max))),
    stepAside() {
      if (!body.dataset.gait && !isFree(position())) {
        moveTo(freeSpot(position()));
      }
    },
    /** Il s'écarte d'un élément qui prend le focus au clavier. */
    avoid(element) {
      const a = element.getBoundingClientRect();
      const b = body.getBoundingClientRect();
      if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) {
        const { max } = range();
        moveTo(a.right + 16 <= max ? a.right + 16 : a.left - width() - 16);
      }
    },
    /** Pose le sol sur le trait du pied de page dès qu'il apparaît. */
    land() {
      const footer = document.querySelector('.site-footer');
      const screenBottom = root.getBoundingClientRect().bottom + lift;
      lift = footer ? Math.max(0, Math.round(screenBottom - footer.getBoundingClientRect().top)) : 0;
      root.style.transform = lift ? `translateY(${-lift}px)` : '';
    },
    /** Pendant le défilement, il trottine sur place. */
    trot(direction) {
      if (carried) {
        return;
      }
      if (isStill() || body.dataset.gait) {
        clearTimeout(paceTimer);
        if (body.dataset.gait !== 'trot') {
          return;
        }
      }
      body.dataset.gait = 'trot';
      body.dataset.face = direction < 0 ? 'left' : 'right';
      paceTimer = setTimeout(stop, 160);
    },
    destroy() {
      clearTimeout(stopTimer);
      clearTimeout(paceTimer);
    },
  };
}
