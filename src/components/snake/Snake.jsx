import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { snake, snakeLines } from '../../content/snake.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon, CloseIcon, PauseIcon, PlayIcon } from '../icons.jsx';
import { isStill } from '../mascot/walker.js';
import Board from './Board.jsx';
import { createGame } from './engine.js';
import { createPainter } from './paint.js';
import '../../styles/snake.css';

// Position des touches, pas la lettre : ZQSD sur un clavier français, WASD sur un anglais.
const KEYS = {
  ArrowUp: 'up',
  ArrowRight: 'right',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  KeyW: 'up',
  KeyD: 'right',
  KeyS: 'down',
  KeyA: 'left',
};

const PAD = [
  ['up', ArrowUpIcon],
  ['left', ArrowLeftIcon],
  ['down', ArrowDownIcon],
  ['right', ArrowRightIcon],
];

const SWIPE = 16; // pixels à parcourir pour tourner

/**
 * Le snake, dans une fenêtre par-dessus la page. Chargé seulement quand on veut jouer.
 * `best` est le record connu, `onBest` le retient, `onClose` reçoit vrai si on a joué.
 */
export default function Snake({ best: knownBest, onBest, onClose }) {
  const { t } = useLanguage();
  const [game] = useState(() => createGame());
  // ready, playing, paused ou over
  const [status, setStatus] = useState('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(knownBest);
  const [drop, setDrop] = useState(game.drop);
  const [gulp, setGulp] = useState(null);
  const [result, setResult] = useState(null);

  const dialogRef = useRef(null);
  const boardRef = useRef(null);
  const svgRef = useRef(null);
  const mainButtonRef = useRef(null);
  const painterRef = useRef(null);
  const elapsed = useRef(0);
  const rounds = useRef(0);

  useLayoutEffect(() => {
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();
    }
    painterRef.current = createPainter(svgRef.current);
    painterRef.current(game, 1);
  }, [game]);

  // En jeu, le clavier va au plateau ; sinon, au bouton qui lance la suite.
  useEffect(() => {
    (status === 'playing' ? boardRef : mainButtonRef).current?.focus({ preventScroll: true });
  }, [status]);

  const play = useCallback(
    (direction) => {
      if (status === 'over') {
        game.reset();
        elapsed.current = 0;
        setScore(0);
        setDrop(game.drop);
        setGulp(null);
        setResult(null);
      }
      if (direction) {
        game.turn(direction);
      }
      setStatus('playing');
    },
    [game, status],
  );

  const steer = useCallback(
    (direction) => {
      if (status === 'playing') {
        game.turn(direction);
      } else if (status !== 'over') {
        play(direction);
      }
    },
    [game, play, status],
  );

  const pause = useCallback(() => setStatus((now) => (now === 'playing' ? 'paused' : now)), []);

  // La partie : une case à la fois, avec un dessin fluide entre deux cases.
  useEffect(() => {
    if (status !== 'playing') {
      return undefined;
    }
    const still = isStill();
    let last = performance.now();
    let frame = 0;

    const finish = () => {
      const lines = snakeLines[game.over];
      const isBest = game.score > best;
      setResult({ end: game.over, isBest, line: lines[rounds.current % lines.length] });
      rounds.current += 1;
      if (isBest) {
        setBest(game.score);
        onBest(game.score);
      }
      setStatus('over');
    };

    const loop = (now) => {
      elapsed.current += Math.min(now - last, 100);
      last = now;
      while (elapsed.current >= game.pace() && !game.over) {
        elapsed.current -= game.pace();
        if (game.tick()) {
          const text = snakeLines.gulp[game.score % snakeLines.gulp.length];
          setScore(game.score);
          setDrop(game.drop);
          setGulp({ ...game.cells[0], id: game.score, text });
        }
      }
      painterRef.current(game, still || game.over ? 1 : elapsed.current / game.pace());
      if (game.over) {
        finish();
      } else {
        frame = requestAnimationFrame(loop);
      }
    };
    frame = requestAnimationFrame(loop);

    const onVisibility = () => document.hidden && pause();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', pause);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', pause);
    };
  }, [best, game, onBest, pause, status]);

  // iOS coupe un geste après un appui long et sélectionne le texte autour : ici, le doigt ne sert qu'à jouer.
  useEffect(() => {
    const board = boardRef.current;
    const onTouch = (event) => {
      if (!event.target.closest('button')) {
        event.preventDefault();
      }
    };
    board.addEventListener('touchstart', onTouch, { passive: false });
    return () => board.removeEventListener('touchstart', onTouch);
  }, []);

  function onKeyDown(event) {
    // Les flèches changent aussi de projet sur une fiche : elles restent dans le jeu.
    event.stopPropagation();
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const direction = KEYS[event.code];
    if (direction) {
      event.preventDefault();
      if (!event.repeat) {
        steer(direction);
      }
    } else if (event.code === 'Space' && status === 'playing' && !event.target.closest('button')) {
      event.preventDefault();
      pause();
    }
  }

  // Le doigt peut rester posé et tourner plusieurs fois de suite.
  const swipe = useRef(null);
  function onPointerDown(event) {
    swipe.current = event.target.closest('button') ? null : { x: event.clientX, y: event.clientY };
  }
  function onPointerMove(event) {
    if (!swipe.current) {
      return;
    }
    const dx = event.clientX - swipe.current.x;
    const dy = event.clientY - swipe.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE) {
      return;
    }
    swipe.current = { x: event.clientX, y: event.clientY };
    if (Math.abs(dx) > Math.abs(dy)) {
      steer(dx > 0 ? 'right' : 'left');
    } else {
      steer(dy > 0 ? 'down' : 'up');
    }
  }
  const endSwipe = () => {
    swipe.current = null;
  };

  const isOver = status === 'over';
  const line = isOver ? result.line : snakeLines[status];

  return (
    <dialog
      ref={dialogRef}
      className="snake"
      aria-labelledby="snake-title"
      onKeyDown={onKeyDown}
      onClose={() => onClose(rounds.current > 0 || score > 0)}
    >
      <div className="snake-panel">
        <header className="snake-bar">
          <h2 id="snake-title" className="snake-title">
            {t(snake.title)}
          </h2>
          <dl className="snake-scores">
            <div>
              <dt>{t(snake.score)}</dt>
              <dd>{score}</dd>
            </div>
            <div>
              <dt>{t(snake.best)}</dt>
              <dd>{best}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="icon-btn"
            aria-label={t(status === 'paused' ? snake.resume : snake.pause)}
            disabled={status === 'ready' || isOver}
            onClick={() => (status === 'paused' ? play() : pause())}
          >
            {status === 'paused' ? <PlayIcon /> : <PauseIcon />}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={t(snake.close)}
            onClick={() => dialogRef.current.close()}
          >
            <CloseIcon />
          </button>
        </header>

        <div
          ref={boardRef}
          className="snake-board"
          tabIndex={-1}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endSwipe}
          onPointerCancel={endSwipe}
        >
          <Board
            svgRef={svgRef}
            drop={drop}
            gulp={gulp && { ...gulp, text: t(gulp.text) }}
            splash={t(snakeLines.splash)}
            end={result?.end}
            label={t(snake.board)}
          />
          {status === 'playing' ? null : (
            // La clé rejoue son apparition d'un message à l'autre.
            <div key={status} className="snake-card" data-late={isOver ? '' : undefined}>
              {result?.isBest ? <p className="badge">{t(snake.record)}</p> : null}
              <p>{t(line)}</p>
              <div className="snake-actions">
                <button ref={mainButtonRef} type="button" className="btn btn-primary" onClick={() => play()}>
                  {t({ ready: snake.start, paused: snake.resume, over: snake.again }[status])}
                </button>
                {isOver ? (
                  <button type="button" className="btn btn-ghost" onClick={() => dialogRef.current.close()}>
                    {t(snake.leave)}
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </div>

        <div className="snake-pad">
          {PAD.map(([direction, Arrow]) => (
            <button
              key={direction}
              type="button"
              className="icon-btn"
              data-direction={direction}
              aria-label={t(snake.directions[direction])}
              // Dès que le doigt touche, sans attendre qu'il se relève ; le clic sert au clavier.
              onPointerDown={() => steer(direction)}
              onClick={(event) => event.detail === 0 && steer(direction)}
            >
              <Arrow size={24} />
            </button>
          ))}
        </div>
        <p className="snake-help snake-help-keys">{t(snake.keys)}</p>
        <p className="snake-help snake-help-touch">{t(snake.touch)}</p>
      </div>
      <p className="sr-only" role="status">
        {isOver ? `${result.isBest ? `${t(snake.record)} ` : ''}${t(line)} ${t(snake.final).replace('{n}', score)}` : ''}
      </p>
    </dialog>
  );
}
