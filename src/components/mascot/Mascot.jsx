import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { eventLines, jokesDone, mascot, pageLines, technoLines } from '../../content/mascot.js';
import { projects } from '../../content/projects.js';
import { snake, snakeAfter } from '../../content/snake.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { CloseIcon } from '../icons.jsx';
import { createCarry } from './carry.js';
import Drop from './Drop.jsx';
import { createMemory, suggest } from './memory.js';
import { createWalker, isStill } from './walker.js';

const CALL_EVENT = 'mascot:call';
const STORAGE_KEY = 'mascot-choice';

const QUIET_GAP = 9000; // entre deux bulles spontanées
const SLEEP_AFTER = 45000;
const SUGGEST_AFTER = 26000;
const FOLLOW_DISTANCE = 240; // plus près que ça, il ne bouge pas

// Ce que le visiteur peut faire, et la réplique qui va avec. Le premier sélecteur trouvé gagne.
const ACTIONS = [
  ['.sfx-btn', 'clac', 'surprised'],
  ['a[download]', 'cv', 'happy'],
  ['a[href^="mailto:"]', 'mail', 'happy'],
  ['a[href*="linkedin.com"]', 'linkedin', 'happy'],
  ['a[href*="github.com"]', 'github', 'happy'],
  ['.picker-btn', 'skills', 'happy'],
  ['.back-to-top', 'top', 'happy'],
];

const isPhone = () => window.matchMedia('(max-width: 767px)').matches;
const readingTime = (text) => Math.max(5000, 2600 + text.length * 60);

/** Pâté : il suit le visiteur, réagit à ce qu'il fait et lui propose des pages, ou une partie de snake. */
export default function Mascot({ page, slug, techno }) {
  const { lang, t } = useLanguage();
  const [away, setAway] = useState(() => document.documentElement.dataset.mascot === 'off');
  // Le snake, chargé quand on y joue. Pendant la partie, il est sur le plateau, plus sur la page.
  const [Snake, setSnake] = useState(null);
  const absent = away || Snake !== null;
  const [bubble, setBubble] = useState(null);
  const [mood, setMood] = useState('calm');
  const [arriving, setArriving] = useState(true);
  // Lu par les lecteurs d'écran, seulement quand le visiteur lui a demandé de parler.
  const [announcement, setAnnouncement] = useState('');

  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const bubbleRef = useRef(null);
  const walkerRef = useRef(null);
  const [memory] = useState(createMemory);
  // Ce qui change souvent sans rien redessiner.
  const live = useRef({ lastBubble: 0, open: false, asleep: false, pokes: [], pointer: null, lang });
  const timers = useRef({});

  const later = useCallback((name, action, delay) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(action, delay);
  }, []);

  const react = useCallback(
    (next, duration = 900) => {
      setMood(next);
      later('mood', () => setMood('calm'), duration);
    },
    [later],
  );

  /**
   * Il ne marche pas en parlant : une fois la bulle fermée, il s'écarte s'il cachait un lien.
   * Il laisse d'abord le temps de le prendre, et ne bouge pas si la souris est sur lui.
   */
  const makeWay = useCallback(() => {
    later(
      'aside',
      () => {
        const aimed = live.current.pointer !== null && bodyRef.current?.matches(':hover');
        if (!live.current.open && !aimed) {
          walkerRef.current?.stepAside();
        }
      },
      1200,
    );
  }, [later]);

  const closeBubble = useCallback(() => {
    clearTimeout(timers.current.bubble);
    live.current.open = false;
    setBubble(null);
    makeWay();
  }, [makeWay]);

  const say = useCallback(
    (text, { links = [], title, n, asked = false, menu = false, game = false, duration } = {}) => {
      live.current.open = true;
      live.current.lastBubble = Date.now();
      setBubble({ text, links, title, n, asked, menu, game, id: Date.now() });
      clearTimeout(timers.current.bubble);
      if (!asked) {
        later('bubble', closeBubble, duration ?? readingTime(text.fr));
      }
    },
    [closeBubble, later],
  );

  /** Réplique liée à un moment : `now` pour répondre à un geste, sinon il attend son tour. */
  const tell = useCallback(
    (key, lines, { now = false, mood: nextMood, ...options } = {}) => {
      if (nextMood) {
        react(nextMood);
      }
      const tooSoon = live.current.open || Date.now() - live.current.lastBubble < QUIET_GAP;
      if (!now && (tooSoon || memory.isQuiet())) {
        return false;
      }
      const text = memory.pick(key, lines);
      if (text) {
        say(text, options);
      }
      return Boolean(text);
    },
    [memory, react, say],
  );

  const propose = useCallback(
    (options) => {
      const offer = options?.asked ? null : memory.offerGame();
      if (offer) {
        say(offer.text, { n: offer.n, game: true, duration: 13000 });
        return;
      }
      const { text, title, links } = suggest({ page, slug, lang, memory });
      say(text, { title, links, duration: 13000, ...options });
    },
    [page, slug, lang, memory, say],
  );

  // Son corps n'existe que s'il est là : la marche commence à ce moment.
  useLayoutEffect(() => {
    if (absent) {
      return undefined;
    }
    const walker = createWalker(rootRef.current, bodyRef.current);
    walkerRef.current = walker;
    walker.land();
    walker.moveTo(walker.range().max, { instant: true });
    return () => {
      walker.destroy();
      walkerRef.current = null;
    };
  }, [absent]);

  // La bulle est centrée sur lui, sans jamais sortir de l'écran.
  const placeBubble = useCallback(() => {
    const node = bubbleRef.current;
    const walker = walkerRef.current;
    if (!node || !walker) {
      return;
    }
    const screen = document.documentElement.clientWidth;
    const x = walker.position();
    const centred = x + walker.width() / 2 - node.offsetWidth / 2;
    const left = Math.min(Math.max(centred, 12), screen - node.offsetWidth - 16);
    node.style.setProperty('--shift', `${Math.round(left - x)}px`);
    node.style.setProperty('--tail', `${Math.round(x + walker.width() / 2 - left)}px`);
    // Tenu tout en haut de l'écran, il parle en dessous de lui.
    node.toggleAttribute('data-below', walker.isCarried() && walker.box().top < node.offsetHeight + 36);
    // Il s'arrête pour parler.
    walker.moveTo(x, { instant: true });
  }, []);
  useLayoutEffect(placeBubble, [bubble, placeBubble]);

  useEffect(() => {
    const pending = timers.current;
    return () => Object.values(pending).forEach(clearTimeout);
  }, []);

  // Nouvelle page : il la regarde, puis dit un mot la première fois.
  useEffect(() => {
    if (absent) {
      return undefined;
    }
    const key = slug && pageLines[slug] ? slug : page;
    const changedLang = live.current.lang !== lang;
    live.current.lang = lang;
    closeBubble();
    const landing = requestAnimationFrame(() => walkerRef.current?.land());

    later(
      'page',
      () => {
        const isNew = !memory.hasSeen(key);
        memory.see(key);
        if (live.current.open) {
          // On lui a déjà parlé : sa réplique ne remplace pas son menu.
          return;
        }
        if (!memory.hasMet()) {
          memory.meet();
          react('happy', 2600);
          // Sur téléphone, la bulle reste courte : elle ne doit pas masquer les boutons de l'accueil.
          say(mascot.hello, isPhone() ? {} : { links: suggest({ page, slug, lang, memory }).links, duration: 12000 });
        } else if (changedLang) {
          tell(`lang-${lang}`, eventLines.lang, { now: true, mood: 'happy' });
        } else if (isNew && !memory.isQuiet()) {
          // Une page introuvable se console avec une partie. Sur téléphone, la bulle libère vite les boutons.
          const game = key === 'introuvable';
          tell(key, pageLines[key], { now: true, mood: 'happy', game, duration: game && !isPhone() ? 13000 : undefined });
        }
      },
      1300,
    );
    return () => {
      cancelAnimationFrame(landing);
      clearTimeout(timers.current.page);
    };
  }, [absent, page, slug, lang, memory, closeBubble, later, react, say, tell]);

  // Une proposition par page : vers la fin de la lecture, ou au bout d'un moment.
  useEffect(() => {
    if (absent) {
      return undefined;
    }
    const arrival = Date.now();
    let done = false;
    const tryNow = () => {
      const busy = live.current.open || live.current.asleep || walkerRef.current?.isCarried() || document.hidden;
      if (done || busy || memory.isQuiet() || Date.now() - live.current.lastBubble < QUIET_GAP) {
        return;
      }
      done = true;
      propose();
    };
    const onScrollEnd = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const room = scrollHeight - clientHeight;
      if (room > 200 && window.scrollY / room > 0.85 && Date.now() - arrival > 6000) {
        tryNow();
      }
    };
    const onScroll = () => later('reading', onScrollEnd, 500);
    const waiting = setInterval(() => {
      if (Date.now() - arrival > SUGGEST_AFTER) {
        tryNow();
      }
    }, 3000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearInterval(waiting);
      window.removeEventListener('scroll', onScroll);
    };
  }, [absent, memory, propose, later]);

  // Filtre par technologie.
  useEffect(() => {
    if (!absent && techno && technoLines[techno]) {
      later('techno', () => tell(`techno-${techno}`, technoLines[techno], { now: true, mood: 'happy' }), 350);
    }
  }, [absent, techno, tell, later]);

  // Tout ce que fait le visiteur ailleurs sur la page.
  useEffect(() => {
    if (absent) {
      return undefined;
    }
    const walker = walkerRef.current;
    const html = document.documentElement;
    const state = live.current;
    const pending = timers.current;
    const eyes = bodyRef.current;
    let frame = 0;
    let lastY = window.scrollY;
    let lastWidth = window.innerWidth;
    let lastTime = performance.now();
    let hiddenAt = 0;

    const wake = () => {
      if (state.asleep) {
        state.asleep = false;
        setMood('calm');
        tell('wake', eventLines.wake, { mood: 'surprised' });
      }
      later(
        'sleep',
        () => {
          if (!state.open) {
            state.asleep = true;
            setMood('asleep');
          }
        },
        SLEEP_AFTER,
      );
    };

    const follow = () => {
      if (state.open || state.asleep || isStill() || state.pointer === null) {
        return;
      }
      const centre = walker.position() + walker.width() / 2;
      const gap = state.pointer - centre;
      if (Math.abs(gap) > FOLLOW_DISTANCE) {
        // Il s'arrête un peu avant le pointeur, pour ne pas se mettre dessous.
        walker.walkNear(state.pointer - Math.sign(gap) * 110 - walker.width() / 2);
      }
    };

    const onPointerMove = (event) => {
      wake();
      if (event.pointerType !== 'mouse') {
        return;
      }
      state.pointer = event.clientX;
      later('follow', follow, 420);
      if (!frame && !isStill()) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          const box = eyes.getBoundingClientRect();
          const dx = event.clientX - (box.left + box.width / 2);
          const dy = event.clientY - (box.top + box.height / 2);
          const reach = Math.hypot(dx, dy) || 1;
          eyes.style.setProperty('--look-x', (dx / reach).toFixed(2));
          eyes.style.setProperty('--look-y', (dy / reach).toFixed(2));
        });
      }
    };

    const onScroll = () => {
      wake();
      walker.land();
      const now = performance.now();
      const moved = window.scrollY - lastY;
      const speed = Math.abs(moved) / Math.max(now - lastTime, 8);
      lastY = window.scrollY;
      lastTime = now;
      if (moved !== 0) {
        walker.trot(moved);
      }
      if (speed > 9) {
        tell('fast', eventLines.fast, { mood: 'surprised' });
      }
      later(
        'settle',
        () => {
          if (state.open) {
            return;
          }
          const room = html.scrollHeight - html.clientHeight;
          if (state.pointer === null && room > 0 && !isStill()) {
            // Écran tactile : il avance au rythme de la lecture.
            const { min, max } = walker.range();
            walker.walkNear(min + (max - min) * Math.min(1, window.scrollY / room));
          } else {
            walker.stepAside();
          }
        },
        260,
      );
    };

    const onClick = (event) => {
      if (rootRef.current?.contains(event.target)) {
        return;
      }
      if (event.target.closest('.motion-toggle')) {
        // Le bouton a déjà changé l'état : on lit le nouveau.
        later('motion', () => tell(isStill() ? 'motionOff' : 'motionOn', eventLines[isStill() ? 'motionOff' : 'motionOn'], { now: true }), 60);
        return;
      }
      const action = ACTIONS.find(([selector]) => event.target.closest(selector));
      if (action) {
        tell(action[1], eventLines[action[1]], { now: true, mood: action[2] });
      } else if (state.open && Date.now() - state.lastBubble > 200) {
        // Un clic ailleurs ferme la bulle, sauf si c'est lui qui vient de l'ouvrir (thème).
        closeBubble();
      }
    };

    const onKeyDown = (event) => {
      wake();
      if (event.key === 'Escape' && state.open) {
        closeBubble();
      }
    };
    const onFocus = (event) => {
      if (!rootRef.current?.contains(event.target) && event.target.matches?.(':focus-visible')) {
        requestAnimationFrame(() => {
          walker.avoid(event.target);
          if (state.open && walker.isMoving()) {
            closeBubble();
          }
        });
      }
    };
    const onCopy = () => tell('copy', eventLines.copy, { mood: 'happy' });
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAt = Date.now();
      } else if (hiddenAt && Date.now() - hiddenAt > 20000) {
        tell('back', eventLines.back, { mood: 'happy' });
      }
    };
    const onResize = () => {
      walker.land();
      // Sur téléphone, la barre du navigateur change la hauteur : il continue alors son chemin.
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        walker.moveTo(walker.position(), { instant: true });
        placeBubble();
      }
    };

    let theme = html.dataset.theme;
    const themeWatcher = new MutationObserver(() => {
      if (html.dataset.theme !== theme) {
        theme = html.dataset.theme;
        tell(theme, eventLines[theme], { now: true, mood: 'surprised' });
      }
    });
    themeWatcher.observe(html, { attributeFilter: ['data-theme'] });
    // La page change de hauteur quand ses images arrivent ou qu'un filtre s'applique.
    const pageWatcher = new ResizeObserver(() => walker.land());
    pageWatcher.observe(document.body);

    wake();
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('copy', onCopy);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(pending.sleep);
      themeWatcher.disconnect();
      pageWatcher.disconnect();
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [absent, closeBubble, later, placeBubble, tell]);

  // On peut le prendre, le porter et le lâcher.
  useEffect(() => {
    if (absent) {
      return undefined;
    }
    const walker = walkerRef.current;
    const pending = timers.current;
    const carry = createCarry(bodyRef.current.querySelector('.mascot-button'), walker, {
      grab() {
        setArriving(false);
        if (!tell('grab', eventLines.grab, { now: true })) {
          closeBubble();
        }
        later('hold', () => tell('hold', eventLines.hold, { now: true }), 7000);
      },
      move: placeBubble,
      shake() {
        tell('shake', eventLines.shake, { now: true });
        react('dizzy', 2000);
      },
      drop: () => clearTimeout(pending.hold),
      land(thrown) {
        if (thrown || !live.current.open) {
          tell(thrown ? 'throw' : 'drop', eventLines[thrown ? 'throw' : 'drop'], { now: thrown });
        }
        makeWay();
      },
    });
    return () => {
      clearTimeout(pending.hold);
      carry.destroy();
    };
  }, [absent, closeBubble, later, makeWay, placeBubble, react, tell]);

  // Rangé, il revient quand on l'appelle depuis le pied de page.
  useEffect(() => {
    const onCall = () => {
      delete document.documentElement.dataset.mascot;
      store('on');
      setArriving(true);
      setAway(false);
      later(
        'call',
        () => {
          propose({ asked: true, menu: true });
          // Le bouton qui l'a appelé vient de disparaître.
          bodyRef.current?.querySelector('.mascot-button')?.focus({ preventScroll: true });
        },
        700,
      );
    };
    window.addEventListener(CALL_EVENT, onCall);
    return () => window.removeEventListener(CALL_EVENT, onCall);
  }, [later, propose]);

  // Bouton « précédent » du navigateur : on quitte la partie avec la page.
  useEffect(() => () => setSnake(null), [page, slug, lang]);

  function focusButton() {
    bodyRef.current?.querySelector('.mascot-button')?.focus({ preventScroll: true });
  }

  function onPlay() {
    closeBubble();
    focusButton();
    memory.skipGame();
    import('../snake/Snake.jsx')
      .then((module) => {
        // Après la partie, il retombera sur la page.
        setArriving(true);
        setSnake(() => module.default);
      })
      .catch(() => say(snake.failed, { asked: true }));
  }

  function onGameClosed(played) {
    setSnake(null);
    requestAnimationFrame(focusButton);
    if (played) {
      const { links } = suggest({ page, slug, lang, memory });
      later('after', () => tell('snake-after', snakeAfter, { now: true, mood: 'happy', links, duration: 13000 }), 1000);
    }
  }

  function announce(text, title) {
    setAnnouncement(t(text).replace('{title}', t(title) ?? ''));
    later('announce', () => setAnnouncement(''), 1500);
  }

  function onPoke() {
    const now = Date.now();
    live.current.pokes = [...live.current.pokes.filter((time) => now - time < 3500), now];
    if (live.current.pokes.length >= 4) {
      live.current.pokes = [];
      const text = memory.pick('poke', eventLines.poke);
      react('surprised');
      if (text) {
        say(text);
        return;
      }
    }
    if (live.current.open && bubble?.asked) {
      closeBubble();
      return;
    }
    react('happy');
    const next = suggest({ page, slug, lang, memory });
    say(next.text, { ...next, asked: true, menu: true });
    announce(next.text, next.title);
  }

  function onJoke() {
    const text = memory.pickJoke() ?? jokesDone;
    react('happy', 1400);
    say(text, { asked: true, menu: text !== jokesDone });
    announce(text);
    if (text === jokesDone) {
      focusButton();
    }
  }

  function onHide() {
    say(mascot.bye, { duration: 60000 });
    announce(mascot.bye);
    // Le menu disparaît : le focus passe sur lui, puis sur le bouton qui le rappelle.
    focusButton();
    later(
      'hide',
      () => {
        const hadFocus = rootRef.current?.contains(document.activeElement);
        closeBubble();
        document.documentElement.dataset.mascot = 'off';
        store('off');
        setAway(true);
        if (hadFocus) {
          // Au clavier, on reste au même endroit : le bouton qui le rappelle est juste avant lui.
          document.querySelector('.mascot-call')?.focus({ preventScroll: true });
        }
      },
      3200,
    );
  }

  function onClose() {
    if (!bubble?.asked) {
      memory.dismiss();
    }
    closeBubble();
    focusButton();
  }

  // La bulle reste tant qu'on la lit ou qu'on la parcourt au clavier.
  const hold = () => clearTimeout(timers.current.bubble);
  const release = () => {
    if (live.current.open && !bubble?.asked) {
      later('bubble', closeBubble, 3500);
    }
  };

  if (Snake && !away) {
    return <Snake best={memory.best()} onBest={memory.saveBest} onClose={onGameClosed} />;
  }
  if (away) {
    return null;
  }

  const fill = (text) =>
    t(text)
      .replace('{title}', t(bubble.title) ?? '')
      .replace('{n}', bubble.n ?? projects.length);

  return (
    <aside ref={rootRef} className="mascot" aria-label={t(mascot.name)} data-mood={mood}>
      <div ref={bodyRef} className="mascot-walk">
        <button
          type="button"
          className="mascot-button"
          data-arriving={arriving ? '' : undefined}
          aria-label={t(mascot.open)}
          aria-expanded={Boolean(bubble)}
          onClick={onPoke}
          onAnimationEnd={(event) => event.target === event.currentTarget && setArriving(false)}
        >
          <Drop page={page} />
        </button>
        {bubble ? (
          <div
            ref={bubbleRef}
            // Le menu garde ses boutons d'une blague à l'autre : le focus reste en place.
            key={bubble.menu ? 'menu' : bubble.id}
            className="mascot-bubble"
            onPointerEnter={hold}
            onPointerLeave={release}
            onFocus={hold}
            onBlur={release}
          >
            <p>{fill(bubble.text)}</p>
            {bubble.links.length > 0 || bubble.menu || bubble.game ? (
              <div className="mascot-actions">
                {bubble.links.map((link) => (
                  <a key={link.key} className="tag tag-link" href={link.href}>
                    {t(link.label)}
                  </a>
                ))}
                {bubble.menu ? (
                  <button type="button" className="tag tag-link" onClick={onJoke}>
                    {t(mascot.joke)}
                  </button>
                ) : null}
                {bubble.menu || bubble.game ? (
                  <button type="button" className="tag tag-link" onClick={onPlay}>
                    {t(snake.play)}
                  </button>
                ) : null}
                {bubble.menu ? (
                  <button type="button" className="mascot-hide" onClick={onHide}>
                    {t(mascot.hide)}
                  </button>
                ) : null}
              </div>
            ) : null}
            <button type="button" className="mascot-close" aria-label={t(mascot.close)} onClick={onClose}>
              <CloseIcon size={16} />
            </button>
          </div>
        ) : null}
      </div>
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </aside>
  );
}

function store(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Stockage indisponible : le choix vaut pour la visite en cours.
  }
}
