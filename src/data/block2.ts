// Fernando's Block 2: 100 days that finish the cut, from 100-day-hybrid-athletic-plan-block2.md
// (Dec 28 2026). Travel sessions, daily mobility and the cardio menus are the same as Block 1's
// (data/plan.ts). Exercise names match Block 1 wherever the lift is the same, so its history follows.
import type { DayType, Phase, PlanExercise } from './plan'

export const BLOCK2_WEEK: Record<number, { dayType: DayType; label: string }> = {
  // JS getDay(): 0 = Sunday
  1: { dayType: 'strengthLower', label: 'Strength Lower — Speed & stability' },
  2: { dayType: 'aerobicEasy', label: 'Easy aerobic (Zone 2)' },
  3: { dayType: 'strengthUpper', label: 'Strength Upper — Hypertrophy' },
  4: { dayType: 'hardConditioning', label: 'Hard conditioning' },
  5: { dayType: 'strengthFull', label: 'Strength Full body — Upper bias, legs light' },
  6: { dayType: 'longEndurance', label: 'Long endurance' },
  0: { dayType: 'rest', label: 'Rest + long flexibility session' },
}

/** Reminders from plan sections 3 to 5, shown on the day's session card. */
export const BLOCK2_TIPS: Record<DayType, string> = {
  aerobicEasy: '40-60 min at a conversational pace, plus core.',
  hardConditioning: 'HYROX once a week at most. In a HYROX week, make Saturday a ride.',
  longEndurance: 'Ride every 2nd or 3rd week to spare the legs, and always after a HYROX Thursday.',
}

const rowWarmUp = (id: string): PlanExercise => ({
  id,
  options: [{ name: 'Row warm-up', cue: 'Easy to moderate, then ramp-up sets before the first heavy lift' }],
  target: { sets: '1', reps: '5 min' },
  weighted: false,
})

export const BLOCK2_LOWER: PlanExercise[] = [
  rowWarmUp('2l-row'),
  { id: '2l-rdl', options: [{ name: 'Romanian deadlift', cue: 'Barbell. Hinge, soft knees, bar close to legs' }], target: { sets: '4', reps: '8' }, wave: true, note: 'Block 1: 100 kg' },
  { id: '2l-curl', options: [{ name: 'Leg Curl', cue: 'Seated or lying machine, slow on the way back' }, { name: 'Nordic hamstring curl', cue: 'Lower slow, control the fall' }], target: { sets: '3', reps: '8-12' }, note: 'Hamstrings' },
  { id: '2l-thrust', options: [{ name: 'Hip thrust', cue: 'Barbell or machine. Drive hips up, squeeze glutes at top' }], target: { sets: '3', reps: '8-10' }, note: 'Glute power' },
  { id: '2l-single', options: [{ name: 'Reverse lunge', cue: 'Barbell. Step back, knee to floor' }, { name: 'Bulgarian split squat', cue: 'Rear foot elevated, upright torso' }], target: { sets: '2', reps: '8/leg' }, note: 'Single-leg control, not a quad burner' },
  { id: '2l-abduction', options: [{ name: 'Hip abduction (machine)', cue: 'Push knees out, pause, return slowly' }], target: { sets: '3', reps: '15' }, note: 'Glute med' },
  { id: '2l-copenhagen', options: [{ name: 'Copenhagen plank', cue: 'Side plank, top leg on bench' }], target: { sets: '2', reps: '20-30s/side' }, note: 'Stability circuit', weighted: false },
  { id: '2l-tib', options: [{ name: 'Tibialis raise', cue: 'Lean on wall, lift toes' }], target: { sets: '2', reps: '15-20' }, note: 'Stability circuit' },
  { id: '2l-core', options: [{ name: 'Hanging knee raise', cue: 'Curl knees to chest, no swing' }], target: { sets: '3', reps: 'to form' }, note: 'Core', weighted: false },
  { id: '2l-calf', options: [{ name: 'Single-leg calf raise', cue: 'Full range, controlled' }], target: { sets: '2', reps: '12-15' }, note: 'About 2x a week', optional: true },
]

export const BLOCK2_UPPER: PlanExercise[] = [
  rowWarmUp('2u-row'),
  { id: '2u-bench', options: [{ name: 'Barbell Bench Press', cue: 'Shoulder blades back, elbows ~45°, bar to lower chest' }], target: { sets: '4', reps: '8' }, wave: true, note: 'Block 1: 65 kg' },
  { id: '2u-pull', options: [{ name: 'Pull-up', cue: 'Full hang to chin over bar; add weight when 10 is easy' }], target: { sets: '4', reps: '6-10' } },
  { id: '2u-ohp', options: [{ name: 'Barbell overhead press', cue: 'Bar on front rack, press straight up, head through' }], target: { sets: '3', reps: '8-10' }, note: 'Block 1: 60 kg' },
  { id: '2u-rowing', options: [{ name: 'Seated Cable Row', cue: 'Squeeze shoulder blades, no swing' }, { name: 'Barbell row', cue: 'Flat back, pull to lower ribs' }], target: { sets: '3', reps: '10-12' }, note: 'Block 1: 90 kg' },
  { id: '2u-pulldown', options: [{ name: 'Lat pulldown', cue: 'Pull to upper chest' }], target: { sets: '2-3', reps: '12' }, note: 'Width, once pull-ups are done' },
  { id: '2u-lateral', options: [{ name: 'Cable Lateral Raise', cue: 'Lead with elbows, constant tension' }, { name: 'Lateral raises', cue: 'Dumbbells. Light weight, lead with elbows' }], target: { sets: '3', reps: '12-15' }, note: 'The V-taper' },
  { id: '2u-triceps', options: [{ name: 'Rope Pushdown', cue: 'Elbows pinned to your sides, press to straight arms' }], target: { sets: '2-3', reps: '12' } },
  { id: '2u-biceps', options: [{ name: 'Cable Curl', cue: 'Elbows pinned, no swing' }, { name: 'DB curl', cue: 'Elbows pinned, no swing' }], target: { sets: '2-3', reps: '12' } },
]

export const BLOCK2_FULL: PlanExercise[] = [
  rowWarmUp('2f-row'),
  { id: '2f-trap', options: [{ name: 'Trap-bar deadlift', cue: 'Drive through the floor, stand tall' }], target: { sets: '4', reps: '8' }, wave: true, note: 'Moderate · Block 1: 100 kg' },
  { id: '2f-incline', options: [{ name: 'Incline barbell press', cue: '30-45° bench, bar to upper chest' }, { name: 'Incline press (machine)', cue: 'Shoulder blades back, full range' }], target: { sets: '3', reps: '8-10' }, note: 'Upper chest' },
  { id: '2f-chin', options: [{ name: 'Chin-ups', cue: 'Underhand grip, full range' }], target: { sets: '3', reps: 'AMRAP' } },
  { id: '2f-slrdl', options: [{ name: 'Single-leg RDL', cue: 'DB or KB. Hinge on one leg, hips square' }], target: { sets: '2', reps: '8/leg' }, note: 'Light' },
  { id: '2f-face', options: [{ name: 'Face pulls', cue: 'Pull to face, elbows high' }], target: { sets: '3', reps: '15' } },
  { id: '2f-fly', options: [{ name: 'Cable rear-delt fly', cue: 'Arms wide, lead with elbows' }], target: { sets: '3', reps: '15' }, note: 'Rear delts, posture' },
  { id: '2f-core', options: [{ name: 'Dead bug', cue: 'Opposite arm/leg, low back flat' }, { name: 'Side plank', cue: 'Hips stacked, straight line' }, { name: 'Pallof press', cue: 'Anti-rotation, press straight out' }], target: { sets: '3', reps: 'rounds' }, note: 'Core circuit: all three each round' },
]

/** The 4-week wave the main barbell lifts follow (plan section 8). */
const WAVE = [
  { sets: '4', reps: '8', note: 'Volume week: 2-3 reps in reserve' },
  { sets: '4', reps: '6', note: 'Load week: about 5% heavier, 1-2 reps in reserve' },
  { sets: '3', reps: '4-5', note: 'Peak week: heaviest sets, 1 rep in reserve' },
  { sets: '2', reps: '6', note: 'Deload week: about 60%, easy' },
]
/** Week 14 and the two days after it: repeat the peak sets and compare. */
const TEST = { sets: '3', reps: '4-5', note: 'Test week: match or beat your week 11 peak' }

/** Three waves, one more volume week, then the test. */
export function waveWeek(week: number) {
  return week >= 14 ? TEST : WAVE[(Math.max(week, 1) - 1) % 4]
}

export const BLOCK2_DELOADS = [4, 8, 12]

export const BLOCK2_PHASES: Phase[] = [
  { name: 'Wave 1', weeks: [1, 4], isDeload: false, note: 'Volume, load, peak, deload.' },
  { name: 'Wave 2', weeks: [5, 8], isDeload: false, note: 'Start 2.5-5% above wave 1.' },
  { name: 'Wave 3', weeks: [9, 12], isDeload: false, note: 'Start 2.5-5% above wave 2.' },
  { name: 'Finish & test', weeks: [13, 15], isDeload: false, note: 'One volume week, then test.' },
]

/** Plan section 2. Maintenance is about 2400-2500 kcal. */
export const BLOCK2_NUTRITION = {
  easy: { calories: 2050, protein: 150, fat: 60, carbs: 180 },
  hard: { calories: 2300, protein: 150, fat: 75, carbs: 240 },
}

export const BLOCK2_LIFTS = {
  arms: ['Barbell overhead press', 'Cable Lateral Raise', 'Lateral raises', 'Face pulls', 'Cable rear-delt fly', 'Rope Pushdown', 'Cable Curl', 'DB curl'],
  back: ['Pull-up', 'Chin-ups', 'Seated Cable Row', 'Barbell row', 'Lat pulldown'],
  chest: ['Barbell Bench Press', 'Incline barbell press', 'Incline press (machine)'],
  legs: ['Trap-bar deadlift', 'Leg Curl', 'Nordic hamstring curl', 'Reverse lunge', 'Bulgarian split squat'],
  glutes: ['Romanian deadlift', 'Hip thrust', 'Hip abduction (machine)', 'Single-leg RDL'],
}
