
import { Link } from 'react-router-dom'
import { useState } from 'react'
import {
  ArrowLeft,
  Check,
  Footprints,
  Clock,
  Dumbbell,
  Trophy,
  Heart,
} from 'lucide-react'

import { saveWorkout } from '../lib/crewService'

// --------------------------------------------------
// 1. WORKOUT DATA
//
// Contribution rule:
// 1 completed rep = 1 step
// 3 seconds of completed timed hold = 1 step
// --------------------------------------------------

const workouts = {
  2: {
    name: 'Busy Day',
    category: 'Quick Move',
    description: 'Two minutes. That is enough to keep moving.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        target: '8 reps',
        steps: 8,
        instruction:
          'Stand with feet shoulder-width apart. Bend your knees, lower comfortably, and stand back up.',
        easier:
          'Use a chair for support and lower only as far as comfortable.',
      },
      {
        name: 'March in Place',
        target: '10 alternating knee lifts',
        steps: 10,
        instruction:
          'Stand tall and gently lift one knee at a time. Each knee lift counts as one rep.',
        easier:
          'March slowly while holding a stable chair.',
      },
    ],
  },

  5: {
    name: 'Quick Move',
    category: 'Quick Move',
    description: 'Five minutes of movement to keep your momentum.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        target: '10 reps',
        steps: 10,
        instruction:
          'Stand with feet shoulder-width apart. Bend your knees and stand back up.',
        easier: 'Use a chair for support.',
      },
      {
        name: 'Wall Push-ups',
        target: '8 reps',
        steps: 8,
        instruction:
          'Place your hands against a wall. Bend your elbows to bring your chest closer, then push back.',
        easier: 'Stand closer to the wall to reduce effort.',
      },
      {
        name: 'March in Place',
        target: '20 alternating knee lifts',
        steps: 20,
        instruction:
          'March gently, lifting one knee at a time. Each knee lift counts as one rep.',
        easier: 'March slowly while holding a stable chair.',
      },
    ],
  },

  15: {
    name: 'Normal Day',
    category: 'Quick Move',
    description: 'A balanced beginner-friendly movement session.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        target: '12 reps',
        steps: 12,
        instruction:
          'Stand with feet shoulder-width apart. Bend your knees and stand back up.',
        easier: 'Use a chair for support.',
      },
      {
        name: 'Wall Push-ups',
        target: '10 reps',
        steps: 10,
        instruction:
          'Place your hands against a wall. Bend your elbows and push back.',
        easier: 'Stand closer to the wall.',
      },
      {
        name: 'March in Place',
        target: '30 alternating knee lifts',
        steps: 30,
        instruction:
          'March gently, lifting your knees one at a time.',
        easier: 'March slowly while holding a stable chair.',
      },
      {
        name: 'Glute Bridges',
        target: '10 reps',
        steps: 10,
        instruction:
          'Lie on your back with knees bent. Gently lift your hips, then lower them.',
        easier:
          'Lift your hips only a small comfortable distance.',
      },
      {
        name: 'Plank Hold',
        target: '15 seconds',
        steps: 5,
        instruction:
          'Support yourself on your forearms and knees, maintaining a comfortable straight line.',
        easier: 'Try a wall plank.',
      },
    ],
  },

  30: {
    name: 'Focused Session',
    category: 'Dedicated Session',
    description:
      'A structured full-body session. Take breaks between sets.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        target: '2 sets × 10 reps',
        steps: 20,
        instruction:
          'Perform 10 comfortable squats, rest, and repeat.',
        easier: 'Use a chair for support.',
      },
      {
        name: 'Wall Push-ups',
        target: '2 sets × 10 reps',
        steps: 20,
        instruction:
          'Perform 10 wall push-ups, rest, and repeat.',
        easier: 'Stand closer to the wall.',
      },
      {
        name: 'Glute Bridges',
        target: '2 sets × 12 reps',
        steps: 24,
        instruction:
          'Lift your hips gently, rest between sets, and repeat.',
        easier: 'Use a smaller comfortable range of movement.',
      },
      {
        name: 'March in Place',
        target: '2 sets × 20 alternating knee lifts',
        steps: 40,
        instruction:
          'March gently, completing 20 alternating knee lifts per set.',
        easier: 'March slowly while holding a stable chair.',
      },
      {
        name: 'Bird Dogs',
        target: '2 sets × 8 reps',
        steps: 16,
        instruction:
          'On hands and knees, extend the opposite arm and leg, then switch sides.',
        easier: 'Move only one arm or one leg at a time.',
      },
      {
        name: 'Calf Raises',
        target: '2 sets × 12 reps',
        steps: 24,
        instruction:
          'Stand near a stable support. Raise your heels and lower slowly.',
        easier: 'Hold a chair for balance.',
      },
    ],
  },

  45: {
    name: 'Extended Session',
    category: 'Dedicated Session',
    description:
      'A longer full-body routine with rest between sets.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        target: '3 sets × 10 reps',
        steps: 30,
        instruction:
          'Perform 10 comfortable squats per set with rest between sets.',
        easier: 'Use a chair for support.',
      },
      {
        name: 'Wall Push-ups',
        target: '3 sets × 10 reps',
        steps: 30,
        instruction:
          'Perform 10 wall push-ups per set.',
        easier: 'Stand closer to the wall.',
      },
      {
        name: 'Glute Bridges',
        target: '3 sets × 12 reps',
        steps: 36,
        instruction:
          'Lift your hips gently and lower them with control.',
        easier: 'Use a smaller comfortable range.',
      },
      {
        name: 'March in Place',
        target: '3 sets × 20 alternating knee lifts',
        steps: 60,
        instruction:
          'March gently, completing 20 alternating knee lifts per set.',
        easier: 'March slowly while holding a stable chair.',
      },
      {
        name: 'Bird Dogs',
        target: '2 sets × 10 reps',
        steps: 20,
        instruction:
          'Extend the opposite arm and leg while maintaining balance.',
        easier: 'Move one limb at a time.',
      },
      {
        name: 'Calf Raises',
        target: '3 sets × 12 reps',
        steps: 36,
        instruction:
          'Raise your heels, pause briefly, and lower slowly.',
        easier: 'Hold a chair for support.',
      },
      {
        name: 'Plank Hold',
        target: '30 seconds',
        steps: 10,
        instruction:
          'Maintain a comfortable supported plank position.',
        easier: 'Use a wall plank.',
      },
    ],
  },

  60: {
    name: 'Full Session',
    category: 'Dedicated Session',
    description:
      'An extended movement session. Rest as needed and move at your own pace.',
    exercises: [
      {
        name: 'Bodyweight Squats',
        target: '3 sets × 12 reps',
        steps: 36,
        instruction:
          'Perform 12 comfortable squats per set.',
        easier: 'Use a chair for support.',
      },
      {
        name: 'Wall Push-ups',
        target: '3 sets × 12 reps',
        steps: 36,
        instruction:
          'Perform 12 wall push-ups per set.',
        easier: 'Stand closer to the wall.',
      },
      {
        name: 'Glute Bridges',
        target: '3 sets × 15 reps',
        steps: 45,
        instruction:
          'Lift your hips gently and lower them with control.',
        easier: 'Use a smaller comfortable range.',
      },
      {
        name: 'March in Place',
        target: '3 sets × 20 alternating knee lifts',
        steps: 60,
        instruction:
          'March gently, completing 20 alternating knee lifts per set.',
        easier: 'March slowly while holding a stable chair.',
      },
      {
        name: 'Bird Dogs',
        target: '3 sets × 10 reps',
        steps: 30,
        instruction:
          'Extend opposite arm and leg, then switch sides.',
        easier: 'Move one limb at a time.',
      },
      {
        name: 'Calf Raises',
        target: '3 sets × 15 reps',
        steps: 45,
        instruction:
          'Raise your heels and lower slowly.',
        easier: 'Hold a chair for support.',
      },
      {
        name: 'Wall Sit',
        target: '60 seconds total',
        steps: 20,
        instruction:
          'Lean against a wall and hold a comfortable seated position. Rest as needed.',
        easier: 'Use a shallower position and shorter holds.',
      },
      {
        name: 'Plank Hold',
        target: '45 seconds total',
        steps: 15,
        instruction:
          'Hold a comfortable supported plank, resting between attempts.',
        easier: 'Use a wall plank.',
      },
    ],
  },
}


// --------------------------------------------------
// 2. HOME COMPONENT
// --------------------------------------------------

function Home() {
  const [selectedWorkout, setSelectedWorkout] = useState(null)
  const [completedExercises, setCompletedExercises] = useState([])
  const [finished, setFinished] = useState(false)

  // Supabase saving state
  const [sessionId, setSessionId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  const workout = selectedWorkout
    ? workouts[selectedWorkout]
    : null

  // Calculate earned contribution steps.
  const completedSteps = workout
    ? workout.exercises.reduce((total, exercise, index) => {
        return completedExercises.includes(index)
          ? total + exercise.steps
          : total
      }, 0)
    : 0

  // Calculate total possible contribution.
  const totalSteps = workout
    ? workout.exercises.reduce(
        (total, exercise) => total + exercise.steps,
        0
      )
    : 0

  // Start a selected workout.
  function startWorkout(minutes) {
    setSelectedWorkout(minutes)
    setCompletedExercises([])
    setFinished(false)
    setSaving(false)
    setSaveError('')

    // One unique ID per workout attempt.
    setSessionId(crypto.randomUUID())
  }

  // Mark an exercise as completed only once.
  function completeExercise(index) {
    setCompletedExercises((previous) => {
      if (previous.includes(index)) {
        return previous
      }

      return [...previous, index]
    })
  }

  // Save the completed workout to Supabase.
  async function finishWorkout() {
    if (
      !workout ||
      completedExercises.length !== workout.exercises.length ||
      saving ||
      !sessionId
    ) {
      return
    }

    setSaving(true)
    setSaveError('')

    try {
      const result = await saveWorkout(
        selectedWorkout,
        sessionId
      )

      if (!result?.success) {
        throw new Error('Workout could not be confirmed as saved.')
      }

      console.log('WORKOUT SAVED SUCCESSFULLY')
      console.log('Workout duration:', selectedWorkout)
      console.log('Contribution steps:', completedSteps)
      console.log('Supabase response:', result)

      setFinished(true)
    } catch (error) {
      console.error('Workout saving failed:', error)

      setSaveError(
        error.message || 'Could not save your workout. Please retry.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Return to the workout selection screen.
  function returnHome() {
    setSelectedWorkout(null)
    setCompletedExercises([])
    setFinished(false)
    setSaving(false)
    setSaveError('')
    setSessionId(null)
  }


  // --------------------------------------------------
  // 3. WORKOUT COMPLETION SCREEN
  // --------------------------------------------------

  if (finished && workout) {
    return (
      <section className="pt-5 text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#B7FF00]/10 text-[#B7FF00]">
          <Trophy size={38} />
        </div>

        <p className="mt-7 text-xs font-bold tracking-widest text-[#B7FF00]">
          WORKOUT COMPLETE
        </p>

        <h1 className="mt-3 text-3xl font-extrabold">
          You showed up.
        </h1>

        <p className="mt-3 text-sm text-[#A4AEA5]">
          That is what matters. Every little effort counts.
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1410] p-6">

          <p className="text-sm text-[#A4AEA5]">
            YOUR CONTRIBUTION
          </p>

          <p className="mt-3 text-5xl font-extrabold text-[#B7FF00]">
            {completedSteps}
          </p>

          <p className="mt-2 text-sm text-[#A4AEA5]">
            Adventure steps earned
          </p>

          <div className="mt-5 border-t border-white/10 pt-4 text-sm">

            <div className="flex justify-between">
              <span className="text-[#A4AEA5]">
                Workout duration selected
              </span>

              <span className="font-bold">
                {selectedWorkout} min
              </span>
            </div>

            <div className="mt-3 flex justify-between">
              <span className="text-[#A4AEA5]">
                Exercises completed
              </span>

              <span className="font-bold">
                {completedExercises.length}/{workout.exercises.length}
              </span>
            </div>

            <div className="mt-3 flex justify-between">
              <span className="text-[#A4AEA5]">
                Database status
              </span>

              <span className="font-bold text-[#B7FF00]">
                Saved
              </span>
            </div>

          </div>

        </div>

        <button
          onClick={returnHome}
          className="mt-8 w-full rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] transition hover:bg-[#caff39]"
        >
          Back to Home
        </button>

      </section>
    )
  }


  // --------------------------------------------------
  // 4. ACTIVE WORKOUT SCREEN
  // --------------------------------------------------

  if (workout) {
    const progress =
      (completedExercises.length / workout.exercises.length) * 100

    return (
      <section className="pt-3">

        <button
          onClick={returnHome}
          className="mb-7 flex items-center gap-2 text-sm text-[#A4AEA5]"
        >
          <ArrowLeft size={17} />
          Back to workouts
        </button>

        <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
          TODAY'S MOVE · {selectedWorkout} MIN
        </p>

        <h1 className="mt-3 text-3xl font-extrabold">
          {workout.name}
        </h1>

        <p className="mt-2 text-sm text-[#A4AEA5]">
          {workout.description}
        </p>

        {/* Workout progress */}
        <div className="mt-7 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A4AEA5]">
              Your progress
            </span>

            <span className="font-bold text-[#B7FF00]">
              {completedExercises.length}/{workout.exercises.length}
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#B7FF00] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>

        {/* Exercise cards */}
        <div className="mt-8 space-y-4">

          {workout.exercises.map((exercise, index) => {
            const isCompleted = completedExercises.includes(index)

            return (
              <article
                key={`${exercise.name}-${index}`}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5"
              >

                <div className="flex items-start justify-between gap-3">

                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
                      EXERCISE {index + 1}
                    </p>

                    <h2 className="mt-2 text-xl font-bold">
                      {exercise.name}
                    </h2>

                    <p className="mt-2 text-sm text-[#A4AEA5]">
                      {exercise.target}
                    </p>
                  </div>

                  {isCompleted && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B7FF00]/10 text-[#B7FF00]">
                      <Check size={20} />
                    </div>
                  )}

                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold">
                    How to do it
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
                    {exercise.instruction}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-black/20 p-3">
                  <p className="text-xs font-bold text-[#B7FF00]">
                    EASIER ALTERNATIVE
                  </p>

                  <p className="mt-2 text-sm text-[#A4AEA5]">
                    {exercise.easier}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">

                  <span className="text-xs text-[#A4AEA5]">
                    +{exercise.steps} steps
                  </span>

                  <button
                    onClick={() => completeExercise(index)}
                    disabled={isCompleted || saving}
                    className="rounded-xl bg-[#B7FF00] px-4 py-3 text-xs font-bold text-[#101800] transition disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isCompleted ? 'Completed' : 'Mark complete'}
                  </button>

                </div>

              </article>
            )
          })}

        </div>

        {/* Contribution progress */}
        <div className="mt-7 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A4AEA5]">
              Earned steps
            </span>

            <span className="text-xl font-extrabold text-[#B7FF00]">
              {completedSteps}/{totalSteps}
            </span>
          </div>

          <p className="mt-3 text-xs leading-5 text-[#A4AEA5]">
            Each completed rep earns one step.
            Every three seconds of a completed hold earns one step.
          </p>

        </div>

        {/* Save error */}
        {saveError && (
          <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
            {saveError}

            <p className="mt-1 text-xs">
              Your workout has not been confirmed as saved. You can retry.
            </p>
          </div>
        )}

        {/* Finish workout */}
        <button
          onClick={finishWorkout}
          disabled={
            completedExercises.length !== workout.exercises.length ||
            saving
          }
          className="mt-5 w-full rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          {saving ? 'Saving workout...' : "Complete Today's Move"}
        </button>

        <p className="mt-3 text-center text-xs leading-5 text-[#A4AEA5]">
          Complete all prescribed exercises and sets to finish your workout.
        </p>

      </section>
    )
  }


  // --------------------------------------------------
  // 5. HOME / WORKOUT SELECTION SCREEN
  // --------------------------------------------------

  return (
    <section>

      <p className="text-sm text-[#A4AEA5]">
        YOUR CREW, YOUR JOURNEY
      </p>

      <h1 className="mt-2 text-3xl font-extrabold">
        Let's move <span className="text-[#B7FF00]">forward.</span>
      </h1>

      <p className="mt-3 text-sm text-[#A4AEA5]">
        Every little effort counts. Start where you are.
      </p>

      {/* Today's Move card */}
      <div className="mt-8 rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5">

        <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
          TODAY'S MOVE
        </p>

        <h2 className="mt-3 text-2xl font-bold">
          What's your kind of day?
        </h2>

        <p className="mt-2 text-sm text-[#A4AEA5]">
          A little movement is always better than none.
        </p>

        {/* Quick Moves */}
        <div className="mt-6">

          <div className="flex items-center gap-2">
            <Footprints size={17} className="text-[#B7FF00]" />

            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              QUICK MOVES
            </p>
          </div>

          <p className="mt-2 text-xs text-[#A4AEA5]">
            For busy days and shorter workouts.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2">

            {[
              { time: 2, label: 'Busy Day' },
              { time: 5, label: 'Quick Move' },
              { time: 15, label: 'Normal Day' },
            ].map((option) => (
              <button
                key={option.time}
                onClick={() => startWorkout(option.time)}
                className="rounded-xl border border-white/10 bg-black/20 p-3 transition hover:border-[#B7FF00]/60 hover:bg-[#B7FF00]/10"
              >
                <span className="block text-lg font-extrabold text-[#B7FF00]">
                  {option.time} min
                </span>

                <span className="mt-1 block text-[10px] text-[#A4AEA5]">
                  {option.label}
                </span>
              </button>
            ))}

          </div>

        </div>

        {/* Dedicated Sessions */}
        <div className="mt-7 border-t border-white/10 pt-6">

          <div className="flex items-center gap-2">
            <Dumbbell size={17} className="text-[#B7FF00]" />

            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              DEDICATED SESSIONS
            </p>
          </div>

          <p className="mt-2 text-xs text-[#A4AEA5]">
            For longer, structured workouts.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2">

            {[
              { time: 30, label: 'Focused' },
              { time: 45, label: 'Extended' },
              { time: 60, label: 'Full Session' },
            ].map((option) => (
              <button
                key={option.time}
                onClick={() => startWorkout(option.time)}
                className="rounded-xl border border-white/10 bg-black/20 p-3 transition hover:border-[#B7FF00]/60 hover:bg-[#B7FF00]/10"
              >
                <span className="block text-lg font-extrabold text-[#B7FF00]">
                  {option.time} min
                </span>

                <span className="mt-1 block text-[10px] text-[#A4AEA5]">
                  {option.label}
                </span>
              </button>
            ))}

          </div>

        </div>

      </div>

      {/* Consistency message */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
            <Clock size={21} />
          </div>

          <div>
            <p className="font-bold">
              Every rep counts.
            </p>

            <p className="mt-1 text-xs leading-5 text-[#A4AEA5]">
              Two minutes or one hour. Your movement contributes to your crew's journey.
            </p>
          </div>

        </div>

      </div>

      {/* Comeback Camp */}
      <Link
        to="/comeback"
        className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5 transition hover:border-[#B7FF00]/40"
      >
        <div>
          <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
            COMEBACK CAMP
          </p>

          <h3 className="mt-2 text-lg font-bold">
            Been away? Welcome back.
          </h3>

          <p className="mt-2 text-xs text-[#A4AEA5]">
            Your journey is still waiting.
          </p>
        </div>

        <Heart size={23} className="shrink-0 text-[#B7FF00]" />
      </Link>

    </section>
  )
}

export default Home
