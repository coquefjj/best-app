import { EMPTY_DATA, type AppData } from '../types'

export const BLOCK2_NAME = 'Fernando Block 2'

/** The food targets Block 2 sets anew; water, sleep and tolerances carry over. */
const isFoodTarget = (key: string) => /^(calories|protein|carbs|fat|fiber)(Easy|Moderate|Hard)?$/.test(key)

/**
 * A new profile for Block 2, made from the Block 1 one, which isn't changed. Meals, habits and
 * settings carry over, along with anything already logged from the start date on. Block 1's
 * workouts come along only as lift history.
 */
export function startBlock2(prev: AppData, startDate: string): AppData {
  const since = <T,>(days: Record<string, T> | undefined): Record<string, T> =>
    Object.fromEntries(Object.entries(days ?? {}).filter(([iso]) => iso >= startDate))
  const { baseTargets, macros: _, ...profile } = prev.profile!
  const targets = Object.fromEntries(Object.entries({ ...baseTargets, ...prev.targets }).filter(([k]) => !isFoodTarget(k)))
  return {
    ...EMPTY_DATA,
    profile: { ...profile, name: BLOCK2_NAME, plan: { templateId: 'hybridBlock2', startDate, lengthDays: 100 } },
    targets,
    savedMeals: prev.savedMeals,
    habitList: prev.habitList,
    gradedMacros: prev.gradedMacros,
    trackedMacros: prev.trackedMacros,
    pastWorkouts: Object.fromEntries(Object.entries({ ...prev.pastWorkouts, ...prev.workouts }).filter(([iso]) => iso < startDate)),
    workouts: since(prev.workouts),
    food: since(prev.food),
    foodSkipped: since(prev.foodSkipped),
    habits: since(prev.habits),
    checkIns: prev.checkIns.filter((c) => c.date >= startDate),
    travelDays: since(prev.travelDays),
    travelGear: since(prev.travelGear),
    // Block 1's strength days aren't in this plan, so only swaps to cardio or rest carry over.
    swaps: Object.fromEntries(Object.entries(since(prev.swaps)).filter(([, s]) => !s.to.startsWith('strength'))),
    dayLevels: since(prev.dayLevels),
  }
}
