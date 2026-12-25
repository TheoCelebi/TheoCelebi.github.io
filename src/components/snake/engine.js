/**
 * Les règles du snake, sans rien dessiner : un plateau, un corps, une goutte.
 * La première case du corps est la tête. `trail[i]` est l'encre du morceau qui suit la case i.
 */
export const COLS = 17;
export const ROWS = 15;

const STEPS = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
const OPPOSITE = { up: 'down', down: 'up', left: 'right', right: 'left' };

const START = [
  { x: 4, y: 3 },
  { x: 3, y: 3 },
  { x: 2, y: 3 },
];
// La première goutte est droit devant lui : on comprend le but sans lire.
const FIRST_DROP = { x: 11, y: 3 };
const OWN_INK = 'var(--accent)';
const INKS = ['yellow', 'pink', 'mint', 'orange', 'periwinkle', 'red', 'cyan', 'violet', 'green'].map(
  (name) => `var(--c-${name})`,
);

// Millisecondes par case : il accélère à chaque goutte, jusqu'à une limite.
const SLOWEST = 155;
const FASTEST = 82;
const GAIN = 2.4;

const same = (a, b) => a.x === b.x && a.y === b.y;

export function createGame(random = Math.random) {
  let turns;
  const game = {};

  function placeDrop() {
    const free = [];
    for (let y = 0; y < ROWS; y += 1) {
      for (let x = 0; x < COLS; x += 1) {
        if (!game.cells.some((cell) => same(cell, { x, y }))) {
          free.push({ x, y });
        }
      }
    }
    return free.length === 0
      ? null
      : { ...free[Math.floor(random() * free.length)], ink: INKS[game.score % INKS.length] };
  }

  game.reset = () => {
    turns = [];
    game.cells = START.map((cell) => ({ ...cell }));
    // La case que la queue vient de quitter : le dessin glisse de l'une à l'autre.
    game.left = { x: START.at(-1).x - 1, y: START.at(-1).y };
    game.trail = [OWN_INK, OWN_INK];
    game.gulps = [];
    game.heading = 'right';
    game.score = 0;
    game.over = null;
    game.drop = { ...FIRST_DROP, ink: INKS[0] };
  };

  game.pace = () => Math.max(FASTEST, SLOWEST - game.score * GAIN);

  /** Retient jusqu'à deux virages d'avance ; un demi-tour sur place est ignoré. */
  game.turn = (direction) => {
    const last = turns.at(-1) ?? game.heading;
    if (direction !== last && direction !== OPPOSITE[last] && turns.length < 2) {
      turns.push(direction);
    }
  };

  /** Avance d'une case. Renvoie vrai s'il a avalé la goutte. En cas de choc, `over` dit pourquoi. */
  game.tick = () => {
    game.heading = turns.shift() ?? game.heading;
    const [dx, dy] = STEPS[game.heading];
    const head = { x: game.cells[0].x + dx, y: game.cells[0].y + dy };
    const eats = game.drop !== null && same(head, game.drop);

    if (head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS) {
      game.over = 'wall';
      return false;
    }
    // La queue libère sa case en même temps qu'il avance, sauf quand il grandit.
    const body = eats ? game.cells : game.cells.slice(0, -1);
    if (body.some((cell) => same(cell, head))) {
      game.over = 'tail';
      return false;
    }

    game.left = game.cells.at(-1);
    game.cells = [head, ...body];
    game.gulps = game.gulps.map((place) => place + 1).filter((place) => place < game.cells.length);
    if (eats) {
      game.score += 1;
      game.trail.push(game.drop.ink);
      game.gulps.push(0);
      game.drop = placeDrop();
      if (game.drop === null) {
        game.over = 'full';
      }
    }
    return eats;
  };

  game.reset();
  return game;
}
