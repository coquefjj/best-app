import { DEFAULT_HABITS } from './data/plan'

export interface SetLog {
  weight: number | null
  reps: number | null
  /** Used instead of reps when the exercise is logged by time. */
  seconds?: number | null
  /** Only on cardio entries: calories burned, from a watch or machine. */
  calories?: number | null
  done: boolean
}

export interface ExerciseLog {
  chosenOption: string
  sets: SetLog[]
  /** 'reps' when missing (logs saved before time-based sets existed). 'cardio' is one entry of time and calories. */
  mode?: 'reps' | 'time' | 'cardio'
  /** Whether sets take a weight; true when missing. */
  weighted?: boolean
}

export interface AerobicLog {
  chosenOption: string
  durationMin: number | null
  distanceKm: number | null
  effort: 'easy' | 'moderate' | 'hard' | null
  /** Optional, typed in from a watch or machine. */
  caloriesBurned?: number | null
}

export interface WorkoutDayLog {
  mobilityDone: boolean
  exercises: Record<string, ExerciseLog>
  aerobic?: AerobicLog
  notes?: string
  /** Set by "Finish workout"; ISO timestamp of when it was finished. */
  completedAt?: string
  /** Exercises added from the library for this day only, in order; their sets live in `exercises` under the same id. */
  added?: { id: string; name: string }[]
}

export interface FoodEntry {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  /** Optional; missing on food logged before Oct 21 2026. */
  fiber?: number
  fat: number
  mealSlot: 'preWorkout' | 'breakfast' | 'morningSnack' | 'lunch' | 'afternoonSnack' | 'dinner' | 'snack'
  /** Local time eaten as "HH:MM" (24 h), set when logged. Missing on food logged before Oct 1 2026. */
  time?: string
}

export interface FoodDayLog {
  entries: FoodEntry[]
}

export interface SavedMeal {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fiber?: number
  fat: number
  mealSlot: FoodEntry['mealSlot']
}

/** One day's recovery numbers and habit entries, keyed by field or habit id. */
export type HabitDayLog = Partial<Record<string, number | boolean>>

/** A habit on the Habits page; its daily entries live in `habits[date][id]`. */
export interface Habit {
  id: string
  label: string
  /**
   * 'minutes' takes any time you did; 'boolean' is a yes/no tick; 'count' takes a number
   * (e.g. steps) and counts once it reaches `target`.
   */
  type: 'minutes' | 'boolean' | 'count'
  /** Count habits only: the number to reach each day, e.g. 10000. */
  target?: number
  /** Count habits only: what is counted, e.g. "steps". */
  unit?: string
}

export interface ProgressCheckIn {
  date: string
  waistCm: number | null
  notes: string
}

export interface AppData {
  /** Missing only on data saved before profiles existed, which is Fernando's. */
  profile?: Profile
  workouts: Record<string, WorkoutDayLog>
  /** Workouts from the block before this one, kept only as lift history: "last" weights and strength Progress. */
  pastWorkouts?: Record<string, WorkoutDayLog>
  food: Record<string, FoodDayLog>
  savedMeals: SavedMeal[]
  habits: Record<string, HabitDayLog>
  checkIns: ProgressCheckIn[]
  /** Habits you track, in order. Removing one keeps its old entries in `habits`. */
  habitList: Habit[]
  /** Targets and minimums changed on the Nutrition and Recovery pages; defaults fill the rest. */
  targets?: Partial<import('./lib/targets').Targets>
  /**
   * Until Oct 7 2026: weeks switched to the travel plan, as each week's Monday ISO date.
   * Loading turns them into `travelDays`.
   */
  travelWeeks?: string[]
  /** Days switched to the travel plan (sections 12 and 13) and the travel session each one shows, keyed by ISO date. */
  travelDays?: Record<string, import('./data/plan').DayType>
  /** Travel days at a calisthenics park instead of with dumbbells (section 13), keyed by ISO date; dumbbells when unset. */
  travelGear?: Record<string, import('./data/plan').TravelGear>
  /** A regular day swapped to a softer session, or a rest day to a workout, keyed by ISO date. Saved logs stay as they are. */
  swaps?: Record<string, SessionSwap>
  /** Calorie day picked on the Workout page (easy, moderate or hard), keyed by ISO date; without one the session decides. */
  dayLevels?: Record<string, import('./lib/targets').DayLevel>
  /**
   * Days food isn't logged on purpose (vacation), keyed by ISO date. They count as no data:
   * grey on the Home Food calendar and left out of Nutrition Progress, whatever was logged.
   */
  foodSkipped?: Record<string, true>
  /** Which macros count toward on target on the Home calendar; the rest are only tracked. */
  gradedMacros?: Partial<Record<import('./lib/targets').Macro, boolean>>
  /** Which of carbs, fiber and fat this profile logs at all; untracked ones are hidden everywhere. */
  trackedMacros?: Partial<Record<import('./lib/targets').Macro, boolean>>
}

/** Who the profile is and what onboarding set up. Profiles made before onboarding existed (Fernando's) have no about. */
export interface Profile {
  name: string
  about?: {
    age: number | null
    sex: 'male' | 'female' | null
    heightCm: number | null
    weightKg: number | null
    activity: 'light' | 'moderate' | 'very'
    goal: 'lose' | 'muscle' | 'hybrid' | 'health'
  }
  plan: import('./data/templates').PlanRef
  /** Targets onboarding set; changes on the Nutrition and Recovery pages go in `targets` on top. */
  baseTargets?: Partial<import('./lib/targets').Targets>
  /** Carbs, fat and fiber by easy and hard day, when onboarding set them (fiber since Oct 21 2026). */
  macros?: { easy: { carbs: number; fat: number; fiber?: number }; hard: { carbs: number; fat: number; fiber?: number } }
  /** false hides sleep score and resting heart rate (no watch to read them from). */
  watch?: boolean
}

export interface SessionSwap {
  to: import('./data/plan').DayType
  reason: import('./data/plan').SwapReason | null
}

export const EMPTY_DATA: AppData = {
  workouts: {},
  food: {},
  savedMeals: [],
  habits: {},
  checkIns: [],
  habitList: DEFAULT_HABITS,
}
