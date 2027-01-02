// How-to sprite strips drawn by Fernando: public/img/moves/<file>, square
// frames of any size laid out left to right. Spec: exercise-anims/sprite-spec.md in the
// project files. A move only shows its "How to" once its PNG exists.

export interface Move {
  file: string
  points?: string[]
  /** A steady cycle (cardio) rather than a rep: every frame gets the same time. */
  cycle?: boolean
}

/** Keyed by the exercise name used in the plan. */
export const MOVES: Record<string, Move> = {
  'Romanian deadlift': {
    file: 'romanian-deadlift.png',
    points: ['Push hips back, knees stay soft', 'Bar slides down close to your legs', 'Flat back, stop when hamstrings are tight', 'Squeeze glutes to stand tall'],
  },
  'Light hinge': { file: 'romanian-deadlift.png' },
  // Travel-week dumbbell versions show the same move.
  'DB Romanian deadlift': { file: 'romanian-deadlift.png' },
  'DB reverse lunge': { file: 'reverse-lunge.png' },
  'DB Bulgarian split squat': { file: 'bulgarian-split-squat.png' },
  'DB hip thrust': { file: 'hip-thrust.png' },
  'DB shoulder press': { file: 'overhead-press.png' },
  'DB single-arm row': { file: 'row.png' },
  'DB bent-over row': { file: 'row.png' },
  'DB lateral raise': { file: 'lateral-raises.png' },
  'DB curl': { file: 'biceps-curl.png' },
  'DB floor press': { file: 'db-floor-press.png' },
  'Towel sliding leg curl': { file: 'towel-sliding-leg-curl.png' },
  'DB thruster': { file: 'db-thruster.png' },
  'DB swing': { file: 'db-swing.png' },
  Burpees: { file: 'burpee.png' },
  'DB overhead triceps extension': { file: 'db-overhead-triceps-extension.png' },
  'DB reverse fly': { file: 'db-reverse-fly.png' },
  'Renegade row': { file: 'renegade-row.png' },
  // Calisthenics travel versions (plan section 13) (batch 12 art), then ones that match a move already drawn.
  'Jump squat': { file: 'jump-squat.png' },
  'Mountain climbers': { file: 'mountain-climbers.png' },
  'Hanging leg raise': { file: 'hanging-leg-raise.png' },
  'L-sit': { file: 'l-sit.png' },
  'Box jump': { file: 'box-jump.png' },
  'Pike push-up': { file: 'pike-push-up.png' },
  'Inverted row': { file: 'inverted-row.png' },
  'Archer push-up': { file: 'archer-push-up.png' },
  'Assisted elevated pistol squat': { file: 'assisted-elevated-pistol-squat.png' },
  'Deep step-up': { file: 'deep-step-up.png' },
  'Walking lunge': { file: 'walking-lunge.png' },
  'Feet-elevated push-up': { file: 'push-up.png' },
  'Decline push-up': { file: 'push-up.png' },
  'Single-leg RDL': { file: 'single-leg-rdl.png' },
  'Nordic hamstring curl': { file: 'nordic-hamstring-curl.png' },
  'Eccentric machine leg curl': { file: 'eccentric-leg-curl.png' },
  'Hip thrust': { file: 'hip-thrust.png' },
  'Reverse lunge': { file: 'reverse-lunge.png' },
  'Bulgarian split squat': { file: 'bulgarian-split-squat.png' },
  'Copenhagen plank': { file: 'copenhagen-plank.png' },
  'Adductor squeeze': { file: 'adductor-squeeze.png' },
  'Banded lateral walk': { file: 'banded-lateral-walk.png' },
  'Side-lying abduction': { file: 'side-lying-abduction.png' },
  'Tibialis raise': { file: 'tibialis-raise.png' },
  'Hanging knee raise': { file: 'hanging-knee-raise.png' },
  Plank: {
    file: 'plank.png',
    points: ['Elbows under shoulders', 'Straight line from heels to head', 'Squeeze glutes, brace like a punch is coming', 'Breathe slowly, don’t let hips sag'],
  },
  'Single-leg calf raise': { file: 'single-leg-calf-raise.png' },
  'DB bench press': { file: 'db-bench-press.png' },
  'Push-up': {
    file: 'push-up.png',
    points: ['Hands just outside shoulders', 'Body in one straight line', 'Elbows about 45° from your sides', 'Chest to the floor, then press away'],
  },
  'Pull-up': { file: 'pull-up.png' },
  'Lat pulldown': { file: 'lat-pulldown.png' },
  'Barbell overhead press': { file: 'barbell-overhead-press.png' },
  'DB overhead press': { file: 'overhead-press.png' },
  'Row (cable/DB)': { file: 'row.png' },
  'Lateral raises': { file: 'lateral-raises.png' },
  'Biceps + triceps': { file: 'biceps-curl.png' },
  'Trap-bar deadlift': { file: 'trap-bar-deadlift.png' },
  'Incline DB press': { file: 'incline-db-press.png' },
  'Chin-ups': { file: 'chin-up.png' },
  'Face pulls': { file: 'face-pulls.png' },
  'Dead bug': { file: 'dead-bug.png' },
  'Side plank': { file: 'side-plank.png' },
  'Pallof press': { file: 'pallof-press.png' },
  // Mateo's 3-day split (data/templates.ts) shows the closest move already drawn.
  'Incline Dumbbell Press': { file: 'incline-db-press.png' },
  'Incline Dumbbell Curl': { file: 'biceps-curl.png' },
  'Cable Curl': { file: 'biceps-curl.png' },
  'Preacher Curl': { file: 'biceps-curl.png' },
  'Standing Hammer Curl': { file: 'biceps-curl.png' },
  'Lat Pulldown': { file: 'lat-pulldown.png' },
  'Seated Cable Row': { file: 'row.png' },
  'Leg Curl': { file: 'eccentric-leg-curl.png' },
  'Calf Raise': { file: 'single-leg-calf-raise.png' },
  'Barbell Hip Thrust': { file: 'hip-thrust.png' },
  'Overhead Press': { file: 'overhead-press.png' },
  'Cable Lateral Raise': { file: 'lateral-raises.png' },
  'Face Pull': { file: 'face-pulls.png' },
  'Barbell Bench Press': { file: 'db-bench-press.png' },
  'Pull-ups': { file: 'pull-up.png' },
  'Overhead Cable Triceps Extension': { file: 'overhead-cable-triceps-extension.png' },
  'Overhead Rope Extension': { file: 'overhead-rope-extension.png' },
  'Dumbbell Pullover': { file: 'db-pullover.png' },
  'Cable Crossover': { file: 'cable-crossover.png' },
  'Low-to-High Cable Fly': { file: 'low-to-high-cable-fly.png' },
  'Rope Pushdown': { file: 'rope-pushdown.png' },
  'Leg Extension': { file: 'leg-extension.png' },
  'Sumo Squat': { file: 'sumo-squat.png' },
  'Kneeling Cable Crunch': { file: 'kneeling-cable-crunch.png' },
  'Cable rear-delt fly': {
    file: 'cable-rear-delt-fly.png',
    points: ['Cables crossed, one handle in each hand', 'Soft elbows, arms sweep out and back', 'Squeeze the backs of your shoulders', 'Return slowly until your arms cross again'],
  },
  // Block 2 (data/block2.ts) shows the closest move already drawn.
  'Barbell row': { file: 'row.png' },
  'Incline barbell press': { file: 'incline-db-press.png' },
  'Row warm-up': { file: 'rowing.png', cycle: true },
  // Library-only extras (data/library.ts); Dips is in the calisthenics travel sessions now.
  'Triceps pushdown (machine)': { file: 'triceps-pushdown-machine.png' },
  Dips: { file: 'dips.png' },
  // Cardio entries in the library, logged as time and calories.
  Running: { file: 'running.png', cycle: true },
  Biking: { file: 'biking.png', cycle: true },
  Swimming: { file: 'swimming.png', cycle: true },
  Rowing: { file: 'rowing.png', cycle: true },
}

export const moveSrc = (m: Move) => `${import.meta.env.BASE_URL}img/moves/${m.file}`

/** How long each frame shows: pause at the start and end positions of a rep. */
export function frameDurations(frames: number, cycle = false): number[] {
  if (cycle) return Array(frames).fill(220)
  if (frames === 4) return [500, 220, 450, 220]
  if (frames <= 2) return Array(frames).fill(800)
  return Array(frames).fill(300)
}
