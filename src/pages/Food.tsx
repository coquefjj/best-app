import { useState, type ReactNode } from 'react'
import { useStore } from '../lib/store'
import { todayISO, formatHuman, addDays, nowHHMM, hhmmToMinutes, formatMinutes } from '../lib/date'
import { parseNum } from '../lib/num'
import { MACROS, OPTIONAL_MACROS, calorieReason, gradedMacros, nutritionTarget, trackedMacros, type Macro } from '../lib/targets'
import type { FoodEntry } from '../types'
import RoomHeader from '../components/RoomHeader'
import DaySwiper from '../components/DaySwiper'
import NutritionProgress from '../components/NutritionProgress'
import TargetSettings, { type DayTargetRow, type TargetRow } from '../components/TargetSettings'
import WeightCard from '../components/WeightCard'
import { MEAL_SLOTS, PICKABLE_SLOTS, nearestSlot, slotInfo } from '../data/meals'
import { Link, useParams } from 'react-router-dom'
import { datesFrom, skippedRun, withFoodSkipped } from '../lib/foodSkip'

const shortDate = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

type MealForm = { name: string; calories: string; protein: string; carbs: string; fiber: string; fat: string; mealSlot: FoodEntry['mealSlot'] }
type MealValues = Omit<FoodEntry, 'id'>

const EMPTY_FORM: MealForm = { name: '', calories: '', protein: '', carbs: '', fiber: '', fat: '', mealSlot: 'breakfast' }

function toForm(m: MealValues): MealForm {
  return { name: m.name, calories: String(m.calories), protein: String(m.protein), carbs: String(m.carbs), fiber: m.fiber ? String(m.fiber) : '', fat: String(m.fat), mealSlot: m.mealSlot }
}

function fromForm(f: MealForm): MealValues {
  return {
    name: f.name.trim(),
    calories: parseNum(f.calories) || 0,
    protein: parseNum(f.protein) || 0,
    carbs: parseNum(f.carbs) || 0,
    // Fiber is optional; left blank it stays off the entry.
    ...(parseNum(f.fiber) ? { fiber: parseNum(f.fiber)! } : {}),
    fat: parseNum(f.fat) || 0,
    mealSlot: f.mealSlot,
  }
}

/** Macros on the second row of the form and Totals, below calories and protein. */
const GRAM_ROW: Macro[] = ['carbs', 'fiber', 'fat']
const MACRO_LABEL = Object.fromEntries(MACROS.map((m) => [m.id, m.label])) as Record<Macro, string>

// Meal first, then the time eaten (when given), then the food itself
function MealFields({ form, setForm, timeField }: { form: MealForm; setForm: (f: MealForm) => void; timeField?: ReactNode }) {
  // Untracked macros are hidden; what an entry already has stays in the form and is saved as it was.
  const tracked = trackedMacros(useStore().data)
  const optional = GRAM_ROW.filter((m) => tracked[m])
  return (
    <>
      <div className="field">
        <label>Meal</label>
        <select value={form.mealSlot} onChange={(e) => setForm({ ...form, mealSlot: e.target.value as FoodEntry['mealSlot'] })}>
          {PICKABLE_SLOTS.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
          {form.mealSlot === 'snack' && <option value="snack">Snack</option>}
        </select>
      </div>
      {timeField}
      <div className="field">
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Chicken + rice" />
      </div>
      <div className="row">
        <div className="field" style={{ flex: 1 }}>
          <label>Calories</label>
          <input type="text" inputMode="decimal" autoComplete="off" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} />
        </div>
        {tracked.protein && (
          <div className="field" style={{ flex: 1 }}>
            <label>Protein (g)</label>
            <input type="text" inputMode="decimal" autoComplete="off" value={form.protein} onChange={(e) => setForm({ ...form, protein: e.target.value })} />
          </div>
        )}
      </div>
      {optional.length > 0 && (
        <div className="row">
          {optional.map((m) => (
            <div className="field" style={{ flex: 1 }} key={m}>
              <label>{MACRO_LABEL[m]} (g)</label>
              <input type="text" inputMode="decimal" autoComplete="off" value={form[m]} onChange={(e) => setForm({ ...form, [m]: e.target.value })} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function TimeField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="field">
      <label>Time eaten</label>
      <input type="time" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

// Inline editor that replaces a row while it is being changed
function MealEditor({ initial, onSave, onCancel, onDelete, note, withTime = false }: {
  initial: MealValues
  onSave: (m: MealValues) => void
  onCancel: () => void
  onDelete: () => void
  note?: string
  /** Show the time eaten (logged food only; saved meals have no time). */
  withTime?: boolean
}) {
  const [form, setForm] = useState(() => toForm(initial))
  const [time, setTime] = useState(initial.time ?? '')
  const save = () => {
    if (!form.name.trim()) return
    onSave(withTime ? { ...fromForm(form), time: time || undefined } : fromForm(form))
  }
  return (
    <div className="meal-editor">
      <MealFields form={form} setForm={setForm} timeField={withTime && <TimeField value={time} onChange={setTime} />} />
      {note && <div className="subtle" style={{ marginBottom: 8 }}>{note}</div>}
      <div className="row">
        <button className="btn secondary" onClick={onCancel}>Cancel</button>
        <button className="btn" onClick={save}>Save</button>
      </div>
      <button className="btn danger full" style={{ marginTop: 8 }} onClick={onDelete}>Delete</button>
    </div>
  )
}

export default function Food() {
  const { date } = useParams<{ date: string }>()
  return <DaySwiper base="food" iso={date ?? todayISO()} renderDay={(iso) => <FoodDay iso={iso} />} />
}

function FoodDay({ iso }: { iso: string }) {
  const { data, setData } = useStore()
  const target = nutritionTarget(data, iso)
  const kcal = calorieReason(data, iso)
  const entries = data.food[iso]?.entries ?? []
  // Earliest first; food logged before times were saved keeps its order at the top.
  const shown = [...entries].sort((a, b) => (hhmmToMinutes(a.time) ?? -1) - (hhmmToMinutes(b.time) ?? -1))
  const [showProgress, setShowProgress] = useState(false)
  // Vacation: a run of days with food not tracked, so they count as no data instead of 0 kcal.
  const run = skippedRun(data, iso)
  const [skipOpen, setSkipOpen] = useState(false)
  const skipDays = (dates: string[], skipped: boolean) => {
    setData((prev) => withFoodSkipped(prev, dates, skipped))
    setSkipOpen(false)
  }
  const [showForm, setShowForm] = useState(false)
  const [saveAsMeal, setSaveAsMeal] = useState(false)
  const [form, setForm] = useState<MealForm>(EMPTY_FORM)
  // New food starts at its meal's preset time; picking another meal moves it to that preset.
  const [newTime, setNewTime] = useState('')
  const setNewForm = (f: MealForm) => {
    if (f.mealSlot !== form.mealSlot) setNewTime(slotInfo(f.mealSlot).time)
    setForm(f)
  }
  const openForm = () => {
    const slot = nearestSlot(hhmmToMinutes(nowHHMM())!)
    setForm({ ...EMPTY_FORM, mealSlot: slot })
    setPickedId('')
    setNewTime(slotInfo(slot).time)
    setShowForm(true)
  }
  const [editingEntry, setEditingEntry] = useState<string | null>(null)
  const [editingMeal, setEditingMeal] = useState<string | null>(null)

  const totals = entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories,
      protein: acc.protein + e.protein,
      carbs: acc.carbs + e.carbs,
      fiber: acc.fiber + (e.fiber ?? 0),
      fat: acc.fat + e.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fiber: 0, fat: 0 },
  )
  // The day's cardio session plus any cardio added from the exercise library.
  const workout = data.workouts[iso]
  const burned =
    (workout?.aerobic?.caloriesBurned ?? 0) +
    Object.values(workout?.exercises ?? {}).reduce((sum, ex) => sum + (ex.mode === 'cardio' ? ex.sets[0]?.calories ?? 0 : 0), 0)

  const addEntry = (entry: Omit<FoodEntry, 'id'>) => {
    setData((prev) => ({
      ...prev,
      food: {
        ...prev.food,
        [iso]: { entries: [...(prev.food[iso]?.entries ?? []), { ...entry, time: entry.time ?? nowHHMM(), id: uid() }] },
      },
    }))
  }

  const removeEntry = (id: string) => {
    setData((prev) => ({
      ...prev,
      food: { ...prev.food, [iso]: { entries: (prev.food[iso]?.entries ?? []).filter((e) => e.id !== id) } },
    }))
  }

  const updateEntry = (id: string, values: MealValues) => {
    setData((prev) => ({
      ...prev,
      food: {
        ...prev.food,
        [iso]: { entries: (prev.food[iso]?.entries ?? []).map((e) => (e.id === id ? { ...values, id } : e)) },
      },
    }))
    setEditingEntry(null)
  }

  const updateSavedMeal = (id: string, values: MealValues) => {
    setData((prev) => ({ ...prev, savedMeals: prev.savedMeals.map((m) => (m.id === id ? { ...values, id } : m)) }))
    setEditingMeal(null)
    if (id === pickedId) setForm(toForm(values))
  }

  // Picking a saved meal fills the form below so the time (or anything else) can be changed before adding.
  const [pickedId, setPickedId] = useState('')
  const pickedMeal = data.savedMeals.find((m) => m.id === pickedId)
  const pickMeal = (id: string) => {
    setPickedId(id)
    setEditingMeal(null)
    const meal = data.savedMeals.find((m) => m.id === id)
    if (!meal) return
    setForm(toForm(meal))
    setNewTime(slotInfo(meal.mealSlot).time)
    setSaveAsMeal(false)
  }

  const submitForm = () => {
    if (!form.name.trim()) return
    const entry = fromForm(form)
    addEntry({ ...entry, time: newTime || undefined })
    if (saveAsMeal) {
      // Saving under an existing name replaces that saved meal
      setData((prev) => ({
        ...prev,
        savedMeals: [
          ...prev.savedMeals.filter((m) => m.name.toLowerCase() !== entry.name.toLowerCase()),
          { ...entry, id: uid() },
        ],
      }))
    }
    setForm(EMPTY_FORM)
    setPickedId('')
    setSaveAsMeal(false)
    setShowForm(false)
  }

  const tracked = trackedMacros(data)
  const optional = GRAM_ROW.filter((m) => tracked[m])
  const entryMacros = (e: FoodEntry) =>
    [
      `${e.calories} kcal`,
      tracked.protein && `${e.protein}g P`,
      tracked.carbs && `${e.carbs}g C`,
      tracked.fiber && e.fiber && `${e.fiber}g fiber`,
      tracked.fat && `${e.fat}g F`,
    ].filter(Boolean).join(' · ')
  const toggleTracked = (m: Macro) =>
    setData((prev) => ({ ...prev, trackedMacros: { ...prev.trackedMacros, [m]: !trackedMacros(prev)[m] } }))

  const graded = gradedMacros(data)
  const toggleGraded = (m: Macro) =>
    setData((prev) => ({ ...prev, gradedMacros: { ...prev.gradedMacros, [m]: !gradedMacros(prev)[m] } }))

  const removeSavedMeal = (id: string) => {
    setData((prev) => ({ ...prev, savedMeals: prev.savedMeals.filter((m) => m.id !== id) }))
    setEditingMeal(null)
    if (id === pickedId) setPickedId('')
  }

  return (
    <div className="page room-page floor-kitchen">

      <RoomHeader room="kitchen" title="Food log" subtitle={`Target today: ${target.calories} kcal${tracked.protein ? ` · ${target.protein} g protein` : ''}`}>
        <div className="top-bar">
          <Link to={`/food/${addDays(iso, -1)}`} className="arrow-btn" aria-label="Previous day">◀</Link>
          <strong>{formatHuman(iso)}</strong>
          <Link to={`/food/${addDays(iso, 1)}`} className="arrow-btn" aria-label="Next day">▶</Link>
        </div>
      </RoomHeader>

      <div className="card">
        <h2 className="card-head">
          <span>Totals</span>
          <span className="card-head-btns">
            <button
              className={`toggle-chip travel-btn${run || skipOpen ? ' selected' : ''}`}
              aria-expanded={skipOpen}
              onClick={() => (run ? skipDays([iso], false) : setSkipOpen((o) => !o))}
            >
              {run ? '✓ ' : ''}Vacation
            </button>
          </span>
        </h2>
        {!run && skipOpen && (
          <div className="travel-swap swap-panel">
            <div className="subtle">Not logging food? Skip it from {formatHuman(iso)} for</div>
            <div className="pill-select" aria-label="Days to skip">
              {[1, 3, 7, 14].map((n) => (
                <button key={n} onClick={() => skipDays(datesFrom(iso, n), true)}>
                  {n === 1 ? 'This day' : `${n} days`}
                </button>
              ))}
            </div>
            <div className="subtle">Those days count as no data, not 0 kcal: grey on the Home calendar and left out of Progress.</div>
          </div>
        )}
        {run && (
          <div className="travel-swap swap-panel skip-note">
            <div>
              <strong>Not tracking food{run.days > 1 ? ` (${shortDate(run.from)} to ${shortDate(run.to)})` : ' this day'}.</strong>{' '}
              <span className="subtle">No data on the Home calendar and left out of Progress{entries.length ? ', even with the food below' : ''}.</span>
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => skipDays([iso], false)}>Track this day</button>
              {run.days > 1 && (
                <button className="btn secondary" onClick={() => skipDays(datesFrom(run.from, run.days), false)}>
                  Track all {run.days}
                </button>
              )}
            </div>
          </div>
        )}
        <div className="stat-grid macro-grid">
          <div style={tracked.protein ? undefined : { gridColumn: 'span 6' }}>
            <div className="stat-value">{Math.round(totals.calories)}</div>
            <div className="stat-label">kcal / {target.calories}</div>
          </div>
          {tracked.protein && (
            <div>
              <div className="stat-value">{Math.round(totals.protein)}g</div>
              <div className="stat-label">protein / {target.protein}g</div>
            </div>
          )}
          {optional.map((m) => (
            // Carbs, fiber and fat share the second row, however many are tracked.
            <div key={m} style={{ gridColumn: `span ${6 / optional.length}` }}>
              <div className="stat-value">{Math.round(totals[m])}g</div>
              <div className="stat-label">{m} / {target[m]}g</div>
            </div>
          ))}
        </div>
        {kcal.why && (
          <div className="subtle kcal-line">
            {kcal.why}
            {kcal.calories !== kcal.plannedCalories ? ` · target ${kcal.calories} kcal (was ${kcal.plannedCalories})` : ` · target stays ${kcal.calories} kcal`}
          </div>
        )}
        {burned > 0 && (
          <div className="subtle burned-line">
            Burned in workout: {Math.round(burned)} kcal · Net: {Math.round(totals.calories - burned)} kcal
          </div>
        )}
      </div>

      <div className="card">
        <h2>Eaten today</h2>
        {entries.length === 0 && <div className="subtle">Nothing logged yet.</div>}
        {shown.map((e) =>
          editingEntry === e.id ? (
            <MealEditor
              key={e.id}
              withTime
              initial={e}
              onSave={(v) => updateEntry(e.id, v)}
              onCancel={() => setEditingEntry(null)}
              onDelete={() => removeEntry(e.id)}
            />
          ) : (
            <div className="food-entry" key={e.id}>
              <button className="entry-text" onClick={() => setEditingEntry(e.id)}>
                {e.time && <span className="entry-time">{formatMinutes(hhmmToMinutes(e.time)!)}</span>}
                {e.name} <span className="subtle">({slotInfo(e.mealSlot).label.toLowerCase()}) · {entryMacros(e)}</span>
              </button>
              <button className="icon-btn edit" aria-label={`Edit ${e.name}`} onClick={() => setEditingEntry(e.id)}>✎</button>
              <button className="icon-btn" aria-label={`Delete ${e.name}`} onClick={() => removeEntry(e.id)}>✕</button>
            </div>
          ),
        )}

        {!showForm ? (
          <button className="btn secondary full" style={{ marginTop: 12 }} onClick={openForm}>
            + Add food
          </button>
        ) : (
          <div style={{ marginTop: 12 }}>
            <div className="quick-add">
              <h3>Quick add</h3>
              {data.savedMeals.length === 0 ? (
                <div className="subtle">No saved meals yet. Tick "Save as a meal" below and it will show up here.</div>
              ) : editingMeal && pickedMeal ? (
                <MealEditor
                  key={pickedMeal.id}
                  initial={pickedMeal}
                  note="Changes apply next time you log it. Food already logged stays as it was."
                  onSave={(v) => updateSavedMeal(pickedMeal.id, v)}
                  onCancel={() => setEditingMeal(null)}
                  onDelete={() => removeSavedMeal(pickedMeal.id)}
                />
              ) : (
                <div className="quick-pick">
                  <select value={pickedMeal?.id ?? ''} onChange={(e) => pickMeal(e.target.value)} aria-label="Saved meal">
                    <option value="">Pick a saved meal…</option>
                    {MEAL_SLOTS.map((slot) => {
                      const meals = data.savedMeals.filter((m) => m.mealSlot === slot.id)
                      return meals.length ? (
                        <optgroup key={slot.id} label={slot.label}>
                          {meals.map((m) => (
                            <option key={m.id} value={m.id}>{m.name} · {m.calories} kcal</option>
                          ))}
                        </optgroup>
                      ) : null
                    })}
                  </select>
                  {pickedMeal && (
                    <>
                      <button className="icon-btn edit" aria-label={`Edit saved meal ${pickedMeal.name}`} onClick={() => setEditingMeal(pickedMeal.id)}>✎</button>
                      <button className="icon-btn" aria-label={`Delete saved meal ${pickedMeal.name}`} onClick={() => removeSavedMeal(pickedMeal.id)}>✕</button>
                    </>
                  )}
                </div>
              )}
              <h3>{pickedMeal ? 'Check and add' : 'Or enter a new one'}</h3>
            </div>
            <MealFields form={form} setForm={setNewForm} timeField={<TimeField value={newTime} onChange={setNewTime} />} />
            <div className="checklist-item" onClick={() => setSaveAsMeal((v) => !v)}>
              <input type="checkbox" checked={saveAsMeal} onChange={(e) => setSaveAsMeal(e.target.checked)} onClick={(e) => e.stopPropagation()} />
              <label>Save as a meal for quick logging later</label>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <button className="btn secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn" onClick={submitForm}>Add</button>
            </div>
          </div>
        )}
      </div>

      <TargetSettings
        byDay={([
          { label: 'Calories', unit: 'kcal', keys: ['caloriesEasy', 'caloriesModerate', 'caloriesHard'], step: 25 },
          { label: 'Protein', unit: 'g', keys: ['proteinEasy', 'proteinModerate', 'proteinHard'], step: 5, macro: 'protein' },
          { label: 'Carbs', unit: 'g', keys: ['carbsEasy', 'carbsModerate', 'carbsHard'], step: 5, macro: 'carbs' },
          { label: 'Fiber', unit: 'g', keys: ['fiberEasy', 'fiberModerate', 'fiberHard'], step: 1, macro: 'fiber' },
          { label: 'Fat', unit: 'g', keys: ['fatEasy', 'fatModerate', 'fatHard'], step: 5, macro: 'fat' },
        ] as (DayTargetRow & { macro?: Macro })[]).filter((r) => !r.macro || tracked[r.macro])}
        rows={[
          { label: 'Calories within ±', unit: 'kcal', target: 'calorieTolerance', min: 'calorieMinTolerance', step: 10 },
          ...(tracked.protein ? [{ label: 'Protein', unit: 'g', min: 'proteinMin' } as TargetRow] : []),
        ]}
        note="Easy days are Tuesday and Sunday; dumbbell and calisthenics travel days are moderate. Pick Easy, Moderate or Hard on Workout to change a day. Moderate starts halfway between easy and hard until you change it. On the Home calendar a day is green when every macro that counts is on target (carbs and fat within 10%, fiber at least its target), yellow when at least one reaches its minimum (within 25%, or 75% of fiber), red when none does. Macros that don't count are only tracked; untracked ones are hidden from logging, totals and Progress."
      >
        <div className="targets-count">
          <div className="targets-head">Track</div>
          <div className="pill-select">
            {MACROS.filter((m) => OPTIONAL_MACROS.includes(m.id)).map((m) => (
              <button key={m.id} className={tracked[m.id] ? 'selected' : ''} aria-pressed={tracked[m.id]} onClick={() => toggleTracked(m.id)}>
                {tracked[m.id] ? '✓ ' : ''}{m.label}
              </button>
            ))}
          </div>
        </div>
        <div className="targets-count">
          <div className="targets-head">Counts toward on target</div>
          <div className="pill-select">
            {MACROS.filter((m) => tracked[m.id]).map((m) => (
              <button key={m.id} className={graded[m.id] ? 'selected' : ''} aria-pressed={graded[m.id]} onClick={() => toggleGraded(m.id)}>
                {graded[m.id] ? '✓ ' : ''}{m.label}
              </button>
            ))}
          </div>
        </div>
      </TargetSettings>

      <button
        className={`btn secondary full progress-toggle${showProgress ? ' open' : ''}`}
        aria-expanded={showProgress}
        onClick={() => setShowProgress((v) => !v)}
      >
        <span>Progress</span>
        <span aria-hidden="true">{showProgress ? '▲' : '▼'}</span>
      </button>
      {showProgress && <NutritionProgress />}

      <WeightCard key={iso} iso={iso} />
    </div>
  )
}
