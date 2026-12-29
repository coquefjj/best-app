// The 100-day hybrid athletic plan, encoded as data.
// Source: 100-day-hybrid-athletic-plan.md (uploaded by Fernando).

/**
 * A session's id within a plan. Fernando's plan uses strengthA, aerobicEasy, ..., rest and
 * the travel sessions (travelDb1 ...); other templates add their own (data/templates.ts).
 */
export type DayType = string

/** Fernando's plan; other profiles have their own (activePlan() in data/templates.ts). */
export const PLAN_START_DATE = '2026-09-13' // Day 1
export const PLAN_LENGTH_DAYS = 100

export interface ExerciseSet {
  /** e.g. "3-4" or "3" */
  sets: string
  /** e.g. "6-8" or "AMRAP" or "20-30s" */
  reps: string
}

export interface ExerciseOption {
  name: string
  cue: string
}

export interface PlanExercise {
  id: string
  /** One or more interchangeable options, e.g. "RDL or single-leg RDL" */
  options: ExerciseOption[]
  target: ExerciseSet
  note?: string
  optional?: boolean
  /** Weight (kg) filled into the first session's sets, before anything was logged. */
  startKg?: number | null
  /** Whether sets take a weight when first logged; true when missing. */
  weighted?: boolean
  /** A main lift whose sets and reps follow the plan's 4-week wave (Block 2). */
  wave?: boolean
}

export const WEEKLY_TEMPLATE: Record<number, { dayType: DayType; label: string }> = {
  // JS getDay(): 0 = Sunday
  1: { dayType: 'strengthA', label: 'Strength A — Lower / Speed & Stability' },
  2: { dayType: 'aerobicEasy', label: 'Easy aerobic (Zone 2)' },
  3: { dayType: 'strengthB', label: 'Strength B — Upper (hypertrophy)' },
  4: { dayType: 'hardConditioning', label: 'Hard conditioning' },
  5: { dayType: 'strengthC', label: 'Strength C — Full body (upper bias)' },
  6: { dayType: 'longEndurance', label: 'Long endurance' },
  0: { dayType: 'rest', label: 'Rest + long flexibility session' },
}

/**
 * Travel days (plan sections 12 and 13): maintain, don't progress. A trip has dumbbells
 * (section 12) or a calisthenics park with bars (section 13); runs and rest are shared.
 * Any day can be swapped to another travel session of the same gear to fit the trip.
 */
export type TravelGear = 'dumbbells' | 'calisthenics'

export const TRAVEL_GEARS: { id: TravelGear; label: string }[] = [
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'calisthenics', label: 'Calisthenics' },
]

/** Section 12: each DB session 1-2x plus 2-3 runs. */
export const TRAVEL_TEMPLATE: Record<number, DayType> = {
  1: 'travelDb1',
  2: 'travelEasyRun',
  3: 'travelDb2',
  4: 'travelQualityRun',
  5: 'travelDb1',
  6: 'travelLongRun',
  0: 'rest',
}

/** Section 13 weekly shape: Cal A, easy run, Cal B, quality run, Cal C, long run, rest. */
export const TRAVEL_CAL_TEMPLATE: Record<number, DayType> = {
  1: 'travelCalA',
  2: 'travelEasyRun',
  3: 'travelCalB',
  4: 'travelQualityRun',
  5: 'travelCalC',
  6: 'travelLongRun',
  0: 'rest',
}

export const TRAVEL_TEMPLATES: Record<TravelGear, Record<number, DayType>> = {
  dumbbells: TRAVEL_TEMPLATE,
  calisthenics: TRAVEL_CAL_TEMPLATE,
}

/**
 * Sessions a travel day can be swapped to, in the order the picker shows them. Sessions
 * with a gear only show for that gear; the rest show for both.
 */
export const TRAVEL_SESSIONS: { dayType: DayType; short: string; label: string; gear?: TravelGear }[] = [
  { dayType: 'travelDb1', short: 'DB 1', label: 'Travel DB Session 1 — Push/pull + posterior chain', gear: 'dumbbells' },
  { dayType: 'travelDb2', short: 'DB 2', label: 'Travel DB Session 2 — Press/row + stability', gear: 'dumbbells' },
  { dayType: 'travelCalA', short: 'Cal A', label: 'Calisthenics A — Lower / posterior & stability', gear: 'calisthenics' },
  { dayType: 'travelCalB', short: 'Cal B', label: 'Calisthenics B — Upper push/pull', gear: 'calisthenics' },
  { dayType: 'travelCalC', short: 'Cal C', label: 'Calisthenics C — Full body (upper bias + stability)', gear: 'calisthenics' },
  { dayType: 'travelEasyRun', short: 'Easy run', label: 'Travel easy run' },
  { dayType: 'travelQualityRun', short: 'Hills run', label: 'Travel quality run (hills / tempo)' },
  { dayType: 'travelLongRun', short: 'Long run', label: 'Travel longer run' },
  { dayType: 'travelCircuit', short: 'DB circuit', label: "Travel DB conditioning circuit (can't run)", gear: 'dumbbells' },
  { dayType: 'travelCalCircuit', short: 'BW circuit', label: "Bodyweight conditioning circuit (can't run)", gear: 'calisthenics' },
  { dayType: 'rest', short: 'Rest', label: 'Rest + long flexibility session' },
]

/** The gear a travel session needs, if it needs one. */
export const travelGearOf = (dayType: DayType): TravelGear | undefined => TRAVEL_SESSIONS.find((t) => t.dayType === dayType)?.gear

/**
 * Softer sessions a regular day can be swapped to when the planned one is too much
 * (tired, sore, sick). The swap is recorded with its reason.
 */
export const SWAP_SESSIONS: { dayType: DayType; short: string }[] = [
  { dayType: 'aerobicEasy', short: 'Easy cardio' },
  { dayType: 'cardio', short: 'Cardio' },
  { dayType: 'rest', short: 'Rest + mobility' },
]

/** Kinds of cardio a day swapped to Cardio can be; HIIT gets hard-day calories, the rest moderate. */
export const CARDIO_OPTIONS = ['Running', 'Bike', 'Swim', 'Rowing', 'HIIT']
export const CARDIO_HARD_OPTIONS = ['HIIT']

export const SWAP_REASONS = [
  { id: 'tired', label: 'Tired' },
  { id: 'sore', label: 'Sore' },
  { id: 'sick', label: 'Sick' },
  { id: 'time', label: 'No time' },
  { id: 'other', label: 'Other' },
  // Offered when a rest day is swapped for a workout.
  { id: 'feltGood', label: 'Felt good' },
  { id: 'makeUp', label: 'Make up a missed day' },
  { id: 'moved', label: 'Moved a session' },
] as const

/** Reasons the Why? picker offers, by whether the planned day was a rest day. */
export const SWAP_REASONS_SOFTER: SwapReason[] = ['tired', 'sore', 'sick', 'time', 'other']
export const SWAP_REASONS_FROM_REST: SwapReason[] = ['feltGood', 'makeUp', 'moved', 'other']

export type SwapReason = (typeof SWAP_REASONS)[number]['id']

export const TRAVEL_EASY_RUN_OPTIONS = ['Easy run']
export const TRAVEL_QUALITY_RUN_OPTIONS = ['Hill repeats', 'Tempo run', 'Run intervals']
export const TRAVEL_LONG_RUN_OPTIONS = ['Longer run']

export const AEROBIC_EASY_OPTIONS = [
  'Easy swim',
  'Easy outdoor ride',
  'Easy indoor spin',
  'Easy indoor row',
  'Easy trail jog',
]

export const HARD_CONDITIONING_OPTIONS = [
  'Hill repeats (6-10 x 60-90s hard uphill, jog down)',
  'Tempo run (20-30 min comfortably hard)',
  'Row intervals (6 x 500m hard / 90s easy)',
  'Bike intervals (5-6 x 3min hard / 3min easy)',
  'HYROX class',
]

export const LONG_ENDURANCE_OPTIONS = [
  'Long trail run',
  'Long ride',
]

export const STRENGTH_A: PlanExercise[] = [
  {
    id: 'a1',
    options: [{ name: 'Romanian deadlift', cue: 'Hinge, soft knees, bar close to legs' }, { name: 'Single-leg RDL', cue: 'Hinge on one leg, hips square' }],
    target: { sets: '3-4', reps: '6-8' },
    note: 'Hamstrings/glutes',
  },
  {
    id: 'a2',
    options: [{ name: 'Nordic hamstring curl', cue: 'Lower slow, control the fall' }, { name: 'Eccentric machine leg curl', cue: 'Slow lowering phase' }],
    target: { sets: '3', reps: '4-6' },
    note: 'Top exercise for hamstring strength & injury prevention',
  },
  {
    id: 'a3',
    options: [{ name: 'Hip thrust', cue: 'Drive hips up, squeeze glutes at top' }],
    target: { sets: '3', reps: '8-10' },
    note: 'Glute/hamstring hip-extension power = speed',
  },
  {
    id: 'a4',
    options: [{ name: 'Reverse lunge', cue: 'Step back, knee to floor' }, { name: 'Bulgarian split squat', cue: 'Rear foot elevated, upright torso' }],
    target: { sets: '2', reps: '8/leg' },
    note: 'Single-leg control, moderate',
  },
  {
    id: 'a5-copenhagen',
    options: [{ name: 'Copenhagen plank', cue: 'Side plank, top leg on bench' }, { name: 'Adductor squeeze', cue: 'Squeeze ball between knees' }],
    target: { sets: '3', reps: '20-30s/side' },
    note: 'Stability circuit — adductors',
  },
  {
    id: 'a5-lateral',
    options: [{ name: 'Banded lateral walk', cue: 'Stay low, tension on band' }, { name: 'Side-lying abduction', cue: 'Lift top leg, hips stacked' }],
    target: { sets: '3', reps: '12-15/side' },
    note: 'Stability circuit — abductors/glute med',
  },
  {
    id: 'a5-tib',
    options: [{ name: 'Tibialis raise', cue: 'Lean on wall, lift toes' }],
    target: { sets: '3', reps: '15-20' },
    note: 'Stability circuit — dorsiflexors (downhill & shin-splint protection)',
  },
  {
    id: 'a6',
    options: [{ name: 'Hanging knee raise', cue: 'Curl knees to chest, no swing' }, { name: 'Plank', cue: 'Straight line, brace core' }],
    target: { sets: '3', reps: 'to form' },
    note: 'Core',
  },
  {
    id: 'a7-calf',
    options: [{ name: 'Single-leg calf raise', cue: 'Full range, controlled' }],
    target: { sets: '2', reps: '12-15' },
    note: 'Optional cosmetic maintenance, ~2x/week',
    optional: true,
  },
]

export const STRENGTH_B: PlanExercise[] = [
  {
    id: 'b1',
    options: [{ name: 'DB bench press', cue: 'Elbows ~45°, full range' }, { name: 'Push-up', cue: 'Body straight, chest to floor' }],
    target: { sets: '4', reps: '8-10' },
  },
  {
    id: 'b2',
    options: [{ name: 'Pull-up', cue: 'Full hang to chin over bar' }, { name: 'Lat pulldown', cue: 'Pull to upper chest' }],
    target: { sets: '4', reps: '8-10' },
  },
  {
    id: 'b3',
    options: [{ name: 'Barbell overhead press', cue: 'Bar on front rack, press straight up, head through' }, { name: 'DB overhead press', cue: 'Brace core, press straight up' }],
    target: { sets: '3', reps: '8-10' },
  },
  {
    id: 'b4',
    options: [{ name: 'Row (cable/DB)', cue: 'Squeeze shoulder blades' }],
    target: { sets: '3', reps: '10-12' },
  },
  {
    id: 'b5',
    options: [{ name: 'Lateral raises', cue: 'Light weight, lead with elbows' }],
    target: { sets: '3', reps: '12-15' },
    note: 'The V-taper',
  },
  {
    id: 'b6',
    options: [{ name: 'Biceps + triceps', cue: 'Any accessory pair' }],
    target: { sets: '2-3', reps: '12 each' },
  },
]

export const STRENGTH_C: PlanExercise[] = [
  {
    id: 'c1',
    options: [{ name: 'Trap-bar deadlift', cue: 'Moderate load, drive through floor' }, { name: 'Light hinge', cue: 'Any light hip-hinge variant' }],
    target: { sets: '3', reps: '6' },
    note: 'Moderate',
  },
  {
    id: 'c2',
    options: [{ name: 'Incline DB press', cue: '30-45° bench angle' }],
    target: { sets: '3', reps: '10' },
  },
  {
    id: 'c3',
    options: [{ name: 'Chin-ups', cue: 'Underhand grip, full range' }],
    target: { sets: '3', reps: 'AMRAP' },
  },
  {
    id: 'c4',
    options: [{ name: 'Single-leg RDL', cue: 'Hinge on one leg' }, { name: 'Reverse lunge', cue: 'Step back, knee to floor' }],
    target: { sets: '2', reps: '8/leg' },
    note: 'Hamstring/glute + single-leg control, light',
  },
  {
    id: 'c5',
    options: [{ name: 'Face pulls', cue: 'Pull to face, elbows high' }],
    target: { sets: '3', reps: '15' },
  },
  {
    id: 'c6',
    options: [{ name: 'Dead bug', cue: 'Opposite arm/leg, low back flat' }, { name: 'Side plank', cue: 'Hips stacked, straight line' }, { name: 'Pallof press', cue: 'Anti-rotation, press straight out' }],
    target: { sets: '3', reps: 'rounds' },
    note: 'Core circuit',
  },
]

export const TRAVEL_DB_1: PlanExercise[] = [
  { id: 't1-press', options: [{ name: 'DB floor press', cue: 'Elbows ~45°, pause on the floor' }, { name: 'Push-up', cue: 'Body straight, chest to floor' }], target: { sets: '4', reps: '8-10' } },
  { id: 't1-row', options: [{ name: 'DB single-arm row', cue: 'Hand on bed/chair, pull to hip' }], target: { sets: '4', reps: '10/side' } },
  { id: 't1-rdl', options: [{ name: 'DB Romanian deadlift', cue: 'Slow tempo, hinge, DBs close to legs' }], target: { sets: '3', reps: '10-12' }, note: 'Slow tempo' },
  { id: 't1-lateral', options: [{ name: 'DB lateral raise', cue: 'Light weight, lead with elbows' }], target: { sets: '3', reps: '12-15' } },
  { id: 't1-lunge', options: [{ name: 'DB reverse lunge', cue: 'Step back, knee to floor' }], target: { sets: '2', reps: '8/leg' } },
  { id: 't1-curl', options: [{ name: 'DB curl', cue: 'Elbows pinned, no swing' }], target: { sets: '2', reps: '12' } },
  { id: 't1-triceps', options: [{ name: 'DB overhead triceps extension', cue: 'Elbows in, lower behind head' }], target: { sets: '2', reps: '12' } },
  { id: 't1-core', options: [{ name: 'Plank', cue: 'Straight line, brace core' }, { name: 'Dead bug', cue: 'Opposite arm/leg, low back flat' }], target: { sets: '2', reps: 'to form' }, note: 'Plank + dead bug' },
]

export const TRAVEL_DB_2: PlanExercise[] = [
  { id: 't2-press', options: [{ name: 'DB shoulder press', cue: 'Brace core, press straight up' }], target: { sets: '4', reps: '8-10' } },
  { id: 't2-row', options: [{ name: 'DB bent-over row', cue: 'Flat back, squeeze shoulder blades' }], target: { sets: '4', reps: '10-12' } },
  { id: 't2-split', options: [{ name: 'DB Bulgarian split squat', cue: 'Rear foot on bed/chair, pause at the bottom' }], target: { sets: '3', reps: '8/leg' }, note: 'Paused' },
  { id: 't2-thrust', options: [{ name: 'DB hip thrust', cue: 'Shoulders on bed, DB on hips' }], target: { sets: '3', reps: '12' } },
  { id: 't2-fly', options: [{ name: 'DB reverse fly', cue: 'Bent over, lead with elbows' }], target: { sets: '3', reps: '12-15' } },
  { id: 't2-ham', options: [{ name: 'Single-leg RDL', cue: 'Hinge on one leg, hips square' }, { name: 'Towel sliding leg curl', cue: 'Heels on towel, hips up, curl in' }], target: { sets: '2', reps: '8' }, note: 'Hamstring finisher' },
  { id: 't2-copenhagen', options: [{ name: 'Copenhagen plank', cue: 'Top foot on a chair' }], target: { sets: '2', reps: '20-30s/side' }, note: 'Stability circuit' },
  { id: 't2-abduction', options: [{ name: 'Side-lying abduction', cue: 'Lift top leg, hips stacked' }], target: { sets: '2', reps: '12-15/side' }, note: 'Stability circuit' },
  { id: 't2-tib', options: [{ name: 'Tibialis raise', cue: 'Lean on wall, lift toes' }], target: { sets: '2', reps: '15-20' }, note: 'Stability circuit' },
  { id: 't2-calf', options: [{ name: 'Single-leg calf raise', cue: 'Full range, controlled' }], target: { sets: '2', reps: '15' }, optional: true },
]

/** "Can't run?" swap: 5 rounds of the circuit. */
export const TRAVEL_CIRCUIT: PlanExercise[] = [
  { id: 'tc-thruster', options: [{ name: 'DB thruster', cue: 'Squat, then drive the DBs overhead' }], target: { sets: '5', reps: '8' } },
  { id: 'tc-swing', options: [{ name: 'DB swing', cue: 'Hinge and snap hips, arms just guide' }], target: { sets: '5', reps: '12' } },
  { id: 'tc-renegade', options: [{ name: 'Renegade row', cue: 'Plank on DBs, row without twisting' }], target: { sets: '5', reps: '8/side' } },
  { id: 'tc-lunge', options: [{ name: 'DB reverse lunge', cue: 'Step back, knee to floor' }], target: { sets: '5', reps: '8/side' } },
  { id: 'tc-burpee', options: [{ name: 'Burpees', cue: 'Chest to floor, jump at the top' }], target: { sets: '5', reps: '8' } },
]

// Section 13, calisthenics park (bars + elevated surfaces). Progress by harder leverage,
// then more reps, then tempo/pauses, then a loaded backpack.
const bw = { weighted: false }

/** Based on Jacob Juul Hansen's bodyweight leg routine; run it 1-2x per travel week. */
export const TRAVEL_CAL_A: PlanExercise[] = [
  { id: 'ca-box', options: [{ name: 'Box jump', cue: 'Do these first, before legs are tired; land soft' }], target: { sets: '3', reps: '5' }, note: 'For power', optional: true, ...bw },
  { id: 'ca-pistol', options: [{ name: 'Assisted elevated pistol squat', cue: 'Stand on a box, free leg drops below it; hold a rail and help with the arms' }], target: { sets: '3', reps: '5+/leg' }, note: 'Stop just short of failure', ...bw },
  { id: 'ca-stepup', options: [{ name: 'Deep step-up', cue: 'Same box: drop into a deep lunge, lean forward, drive up' }], target: { sets: '2', reps: 'near failure/leg' }, ...bw },
  { id: 'ca-nordic', options: [{ name: 'Nordic hamstring curl', cue: 'Heels under a bar, knees padded, lower slowly, push back up with hands' }], target: { sets: '2-3', reps: '6-8' }, note: 'Not to failure; hips fully extended is harder', ...bw },
  { id: 'ca-calf', options: [{ name: 'Single-leg calf raise', cue: 'Heel off a step edge, full stretch' }], target: { sets: '2', reps: 'to failure' }, ...bw },
  { id: 'ca-copenhagen', options: [{ name: 'Copenhagen plank', cue: 'Side plank, top leg on a bench' }], target: { sets: '3', reps: '20-30s/side' }, note: 'Stability (physio focus)', ...bw },
  { id: 'ca-abduction', options: [{ name: 'Side-lying abduction', cue: 'Lift top leg, hips stacked' }], target: { sets: '3', reps: '15/side' }, note: 'Stability (physio focus)', ...bw },
  { id: 'ca-tib', options: [{ name: 'Tibialis raise', cue: 'Lean on a wall, lift toes' }], target: { sets: '3', reps: '15-20' }, note: 'Stability (physio focus)', ...bw },
  { id: 'ca-core', options: [{ name: 'Hanging leg raise', cue: 'High bar, legs up without swinging' }, { name: 'Hanging knee raise', cue: 'Curl knees to chest, no swing' }], target: { sets: '3', reps: '10' }, ...bw },
]

/** Upper push/pull, hypertrophy bias: the "look". */
export const TRAVEL_CAL_B: PlanExercise[] = [
  { id: 'cb-pull', options: [{ name: 'Pull-up', cue: 'Full hang to chin over bar' }], target: { sets: '4', reps: '6-10' }, note: 'Progress: tempo, then backpack load', ...bw },
  { id: 'cb-dips', options: [{ name: 'Dips', cue: 'Parallel bars, shoulders down, lower to 90°, press up' }], target: { sets: '4', reps: '8-12' }, ...bw },
  { id: 'cb-push', options: [{ name: 'Feet-elevated push-up', cue: 'Feet on a bench, body straight, chest to floor' }], target: { sets: '3', reps: '12-20' }, note: 'Progress: archer / decline', ...bw },
  { id: 'cb-row', options: [{ name: 'Inverted row', cue: 'Under the parallel bars, body straight, chest to bar' }], target: { sets: '3', reps: '10-15' }, ...bw },
  { id: 'cb-pike', options: [{ name: 'Pike push-up', cue: 'Feet elevated, hips high, head toward the floor' }], target: { sets: '3', reps: '8-12' }, note: 'Progress toward handstand push-up', ...bw },
  { id: 'cb-chin', options: [{ name: 'Chin-ups', cue: 'Underhand grip, full range' }], target: { sets: '2', reps: 'AMRAP' }, ...bw },
]

/** Full body, upper bias plus stability. */
export const TRAVEL_CAL_C: PlanExercise[] = [
  { id: 'cc-pull', options: [{ name: 'Pull-up', cue: 'Full hang to chin over bar' }, { name: 'Chin-ups', cue: 'Underhand grip, full range' }], target: { sets: '3', reps: '8' }, ...bw },
  { id: 'cc-dips', options: [{ name: 'Dips', cue: 'Parallel bars, shoulders down, lower to 90°, press up' }], target: { sets: '3', reps: '10' }, ...bw },
  { id: 'cc-push', options: [{ name: 'Archer push-up', cue: 'Wide hands, lower toward one hand, other arm straight' }, { name: 'Decline push-up', cue: 'Feet up on a bench, body straight' }], target: { sets: '3', reps: '10' }, ...bw },
  { id: 'cc-rdl', options: [{ name: 'Single-leg RDL', cue: 'Slow, hinge on one leg, hips square' }], target: { sets: '3', reps: '10/leg' }, note: 'Slow', ...bw },
  { id: 'cc-squat', options: [{ name: 'Bulgarian split squat', cue: 'Rear foot on a bench, upright torso' }, { name: 'Assisted elevated pistol squat', cue: 'Stand on a box, hold a rail, help with the arms' }], target: { sets: '3', reps: '8/leg' }, ...bw },
  { id: 'cc-row', options: [{ name: 'Inverted row', cue: 'Under the parallel bars, body straight, chest to bar' }], target: { sets: '3', reps: '12' }, ...bw },
  { id: 'cc-core', options: [{ name: 'L-sit', cue: 'On the parallel bars, legs straight out, shoulders down' }, { name: 'Hanging leg raise', cue: 'High bar, legs up without swinging' }], target: { sets: '3', reps: 'to form' }, note: 'Core', ...bw },
  { id: 'cc-copenhagen', options: [{ name: 'Copenhagen plank', cue: 'Side plank, top leg on a bench' }], target: { sets: '3', reps: '20-30s/side' }, note: 'Stability', ...bw },
  { id: 'cc-tib', options: [{ name: 'Tibialis raise', cue: 'Lean on a wall, lift toes' }], target: { sets: '2', reps: '20' }, ...bw },
]

/** Thursday when running isn't possible: 4-5 rounds, keep rest short. */
export const TRAVEL_CAL_CIRCUIT: PlanExercise[] = [
  { id: 'cx-burpee', options: [{ name: 'Burpees', cue: 'Chest to floor, jump at the top' }], target: { sets: '4-5', reps: '10' }, ...bw },
  { id: 'cx-jump', options: [{ name: 'Jump squat', cue: 'Squat to parallel, jump, land soft' }], target: { sets: '4-5', reps: '15' }, ...bw },
  { id: 'cx-pull', options: [{ name: 'Pull-up', cue: 'Full hang to chin over bar' }], target: { sets: '4-5', reps: '8' }, ...bw },
  { id: 'cx-dips', options: [{ name: 'Dips', cue: 'Parallel bars, shoulders down, lower to 90°, press up' }], target: { sets: '4-5', reps: '10' }, ...bw },
  { id: 'cx-climber', options: [{ name: 'Mountain climbers', cue: 'Plank, drive knees to chest fast' }], target: { sets: '4-5', reps: '30' }, ...bw },
  { id: 'cx-lunge', options: [{ name: 'Walking lunge', cue: 'Long steps, back knee near the floor' }], target: { sets: '4-5', reps: '20' }, ...bw },
]

export const SESSIONS_BY_TYPE: Partial<Record<DayType, PlanExercise[]>> = {
  strengthA: STRENGTH_A,
  strengthB: STRENGTH_B,
  strengthC: STRENGTH_C,
  travelDb1: TRAVEL_DB_1,
  travelDb2: TRAVEL_DB_2,
  travelCircuit: TRAVEL_CIRCUIT,
  travelCalA: TRAVEL_CAL_A,
  travelCalB: TRAVEL_CAL_B,
  travelCalC: TRAVEL_CAL_C,
  travelCalCircuit: TRAVEL_CAL_CIRCUIT,
}

export const MOBILITY_DAILY = [
  'Hip flexor stretch 45s/side',
  '90/90 hips 8/side',
  'Wall ankle rocks 10/side',
  'Thoracic rotations 8/side',
  'Hamstring/calf 45s each',
]

export interface Phase {
  name: string
  weeks: [number, number]
  isDeload: boolean
  note: string
}

export const PHASES: Phase[] = [
  { name: 'Phase 1 — Foundation', weeks: [1, 3], isDeload: false, note: 'Technique, consistency, habit. Lock in the protein target first.' },
  { name: 'Phase 2 — Build', weeks: [4, 7], isDeload: false, note: 'Progressive overload. Deload week 7.' },
  { name: 'Phase 3 — Intensify', weeks: [8, 11], isDeload: false, note: 'Heaviest compound work. Hold aerobic volume steady.' },
  { name: 'Phase 4 — Sharpen & Reveal', weeks: [12, 14], isDeload: false, note: 'Consolidate, prioritize sleep. Deload + test week 14.' },
]

export function getWeekNumber(dayOfPlan: number): number {
  return Math.ceil(dayOfPlan / 7)
}

/** Nutrition targets per day type, per plan section 2. */
export const NUTRITION_TARGETS = {
  easy: { calories: 2100, calorieRange: [2000, 2200] as [number, number], protein: 150, fat: 65, carbs: 160 },
  hard: { calories: 2450, calorieRange: [2300, 2600] as [number, number], protein: 150, fat: 75, carbs: 280 },
}

/** Recovery log fields in the bedroom (Recovery). */
export const HABIT_DEFS = [
  { id: 'water', label: 'Water', type: 'number', unit: 'L' },
  { id: 'sleepHours', label: 'Sleep hours', type: 'number', unit: 'h' },
  { id: 'sleepScore', label: 'Sleep score', type: 'number', unit: '' },
  { id: 'restingHr', label: 'Resting heart rate', type: 'number', unit: 'bpm' },
] as const

/**
 * Habits in the office (Habits) that a new install starts with. You can add, rename and
 * remove them in the app; the list is saved as `habitList`. `minutes` habits take any
 * time and the streak counts days, not minutes.
 */
export const DEFAULT_HABITS: { id: string; label: string; type: 'minutes' | 'boolean' | 'count' }[] = [
  { id: 'readingMin', label: 'Reading', type: 'minutes' },
  { id: 'meditationMin', label: 'Meditation', type: 'minutes' },
  { id: 'noSocialMedia', label: 'No social media', type: 'boolean' },
  { id: 'noAlcohol', label: 'No alcohol', type: 'boolean' },
]
