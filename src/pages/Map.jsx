
import { useCallback, useEffect, useState } from 'react'
import {
  Flag,
  LockKeyhole,
  Mountain,
  Trees,
  Tent,
  Compass,
  Footprints,
  Check,
  RefreshCw,
  Users,
  AlertCircle,
} from 'lucide-react'

import { supabase } from '../lib/supabase'
import { getMyCrew } from '../lib/crewService'

// --------------------------------------------------
// 1. ADVENTURE DESTINATIONS
// --------------------------------------------------

const destinations = [
  {
    id: 1,
    name: 'The Trailhead',
    subtitle: 'Every journey starts somewhere.',
    requiredSteps: 0,
    icon: Compass,
  },
  {
    id: 2,
    name: 'First Camp',
    subtitle: 'Your crew has taken its first steps.',
    requiredSteps: 100,
    icon: Tent,
  },
  {
    id: 3,
    name: 'Pine Ridge',
    subtitle: 'A new destination is within reach.',
    requiredSteps: 250,
    icon: Trees,
  },
  {
    id: 4,
    name: 'Mountain Pass',
    subtitle: 'Keep moving forward together.',
    requiredSteps: 500,
    icon: Mountain,
  },
  {
    id: 5,
    name: 'The Summit',
    subtitle: 'A bigger adventure awaits your crew.',
    requiredSteps: 800,
    icon: Flag,
  },
]

// --------------------------------------------------
// 2. MAP COMPONENT
// --------------------------------------------------

function Map() {
  const [crew, setCrew] = useState(null)
  const [totalSteps, setTotalSteps] = useState(0)
  const [completedWorkouts, setCompletedWorkouts] = useState(0)
  const [memberContributions, setMemberContributions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshing, setRefreshing] = useState(false)

  // ------------------------------------------------
  // 3. FETCH REAL CREW AND WORKOUT DATA
  // ------------------------------------------------

  const loadMapData = useCallback(async () => {
    try {
      setError('')

      // Get the current user's crew.
      const crewData = await getMyCrew()

      if (!crewData) {
        setCrew(null)
        setTotalSteps(0)
        setCompletedWorkouts(0)
        setMemberContributions([])
        return
      }

      setCrew(crewData)

      const crewId = crewData.crew.id

      // Fetch completed workouts belonging to this crew.
      const { data: workouts, error: workoutError } =
        await supabase
          .from('workouts')
          .select(
            'member_id, contribution_steps, completed_at'
          )
          .eq('crew_id', crewId)
          .order('completed_at', { ascending: true })

      if (workoutError) {
        throw workoutError
      }

      const savedWorkouts = workouts || []

      // Calculate total crew contribution.
      const total = savedWorkouts.reduce(
        (sum, workout) =>
          sum + (Number(workout.contribution_steps) || 0),
        0
      )

      setTotalSteps(total)
      setCompletedWorkouts(savedWorkouts.length)

      // Calculate each member's contribution.
      const contributionByMember = {}

      savedWorkouts.forEach((workout) => {
        const memberId = workout.member_id

        contributionByMember[memberId] =
          (contributionByMember[memberId] || 0) +
          (Number(workout.contribution_steps) || 0)
      })

      // Include members who have not completed a workout yet.
      const memberList = (crewData.members || []).map(
        (member) => ({
          id: member.id,
          nickname: member.nickname,
          role: member.role,
          steps: contributionByMember[member.id] || 0,
        })
      )

      setMemberContributions(memberList)
    } catch (err) {
      console.error('Adventure Map loading error:', err)
      setError(err.message || 'Could not load crew progress.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  // Load data when the Map screen opens.
  useEffect(() => {
    loadMapData()
  }, [loadMapData])

  // Refresh when the user returns to the browser tab.
  useEffect(() => {
    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        loadMapData()
      }
    }

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange
    )

    return () => {
      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      )
    }
  }, [loadMapData])

  function handleRefresh() {
    setRefreshing(true)
    loadMapData()
  }

  // ------------------------------------------------
  // 4. CALCULATE DESTINATION PROGRESS
  // ------------------------------------------------

  const nextDestination = destinations.find(
    (destination) => destination.requiredSteps > totalSteps
  )

  const previousDestination = [...destinations]
    .reverse()
    .find(
      (destination) => destination.requiredSteps <= totalSteps
    )

  const stepsLeft = nextDestination
    ? nextDestination.requiredSteps - totalSteps
    : 0

  const stepsFromPrevious = previousDestination
    ? totalSteps - previousDestination.requiredSteps
    : 0

  const stepsToNext = nextDestination
    ? nextDestination.requiredSteps -
      previousDestination.requiredSteps
    : 1

 const progressPercentage = nextDestination
  ? Math.min(
      100,
      Math.max(0, (totalSteps / nextDestination.requiredSteps) * 100)
    )
  : 100

  // ------------------------------------------------
  // 5. LOADING STATE
  // ------------------------------------------------

  if (loading) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center text-center">

        <RefreshCw
          size={30}
          className="animate-spin text-[#B7FF00]"
        />

        <h2 className="mt-5 text-xl font-bold">
          Loading your adventure...
        </h2>

        <p className="mt-2 text-sm text-[#A4AEA5]">
          Fetching your crew's latest progress.
        </p>

      </section>
    )
  }

  // ------------------------------------------------
  // 6. ERROR STATE
  // ------------------------------------------------

  if (error) {
    return (
      <section className="pt-8">

        <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-5">

          <AlertCircle
            size={25}
            className="text-red-400"
          />

          <h2 className="mt-3 text-lg font-bold">
            Couldn't load your adventure.
          </h2>

          <p className="mt-2 break-words text-sm text-[#A4AEA5]">
            {error}
          </p>

          <button
            onClick={handleRefresh}
            className="mt-5 flex items-center gap-2 rounded-xl bg-[#B7FF00] px-5 py-3 font-bold text-[#101800]"
          >
            <RefreshCw size={16} />
            Try again
          </button>

        </div>

      </section>
    )
  }

  // ------------------------------------------------
  // 7. NO CREW STATE
  // ------------------------------------------------

  if (!crew) {
    return (
      <section className="pt-8">

        <h1 className="text-3xl font-extrabold">
          Adventure <span className="text-[#B7FF00]">Map.</span>
        </h1>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

          <Users
            size={30}
            className="text-[#B7FF00]"
          />

          <h2 className="mt-4 text-xl font-bold">
            Your adventure starts with a crew.
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
            Create a crew or join your friends to start
            collecting shared adventure steps.
          </p>

        </div>

      </section>
    )
  }

  // ------------------------------------------------
  // 8. MAIN ADVENTURE MAP
  // ------------------------------------------------

  return (
    <section className="pb-6">

      {/* Page heading */}

      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
        YOUR CREW'S JOURNEY
      </p>

      <h1 className="mt-3 text-3xl font-extrabold">
        Adventure <span className="text-[#B7FF00]">Map.</span>
      </h1>

      <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
        Every rep takes your crew one step further.
        Explore the journey you're building together.
      </p>

      {/* Shared progress card */}

      <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5">

        <div className="flex items-center justify-between gap-3">

          <div>
            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              SHARED CREW PROGRESS
            </p>

            <h2 className="mt-2 text-xl font-bold">
              {crew.crew.name}
            </h2>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
            <Footprints size={23} />
          </div>

        </div>

        <div className="mt-7 flex items-end gap-2">

          <span className="text-5xl font-extrabold text-[#B7FF00]">
            {totalSteps}
          </span>

          <span className="mb-2 text-sm text-[#A4AEA5]">
            shared steps
          </span>

        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-white/10 bg-black/20 p-3">
            <p className="text-2xl font-extrabold text-[#B7FF00]">
              {completedWorkouts}
            </p>

            <p className="mt-1 text-xs text-[#A4AEA5]">
              Completed workouts
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/20 p-3">
            <p className="text-2xl font-extrabold text-[#B7FF00]">
              {memberContributions.length}
            </p>

            <p className="mt-1 text-xs text-[#A4AEA5]">
              Crew members
            </p>
          </div>

        </div>

        {/* Next destination */}

        <div className="mt-6 flex items-center justify-between gap-3">

          <div>
            <p className="text-xs text-[#A4AEA5]">
              {nextDestination
                ? 'NEXT DESTINATION'
                : 'ALL DESTINATIONS UNLOCKED'}
            </p>

            <p className="mt-1 font-bold">
              {nextDestination
                ? nextDestination.name
                : 'The Summit'}
            </p>
          </div>

          <p className="text-right text-sm font-bold text-[#B7FF00]">
            {nextDestination
              ? `${stepsLeft} steps left`
              : 'Completed!'}
          </p>

        </div>

        {/* Progress bar */}

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">

          <div
            className="h-full rounded-full bg-[#B7FF00] transition-all duration-500"
            style={{
              width: `${progressPercentage}%`,
            }}
          />

        </div>

        <div className="mt-2 flex justify-between text-xs text-[#A4AEA5]">

  <span>
    {totalSteps} steps completed
  </span>

  <span>
    {nextDestination
      ? `${nextDestination.requiredSteps} steps needed`
      : '800+ steps'}
  </span>

</div>

        <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-[#A4AEA5]">
          Everyone contributes. No rankings, no competition
          between friends. Just one crew moving forward.
        </p>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-semibold text-[#A4AEA5] transition hover:border-[#B7FF00]/40 hover:text-[#B7FF00] disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={refreshing ? 'animate-spin' : ''}
          />

          {refreshing ? 'Refreshing...' : 'Refresh crew progress'}
        </button>

      </div>

      {/* Individual contributions */}

      <div className="mt-7">

        <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
          YOUR PEOPLE
        </p>

        <h2 className="mt-2 text-2xl font-extrabold">
          Everyone contributes.
        </h2>

        <p className="mt-2 text-sm text-[#A4AEA5]">
          See how your crew is moving forward together.
        </p>

        <div className="mt-5 space-y-3">

          {memberContributions.map((member) => (

            <div
              key={member.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0E1410] p-4"
            >

              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B7FF00]/10 font-bold text-[#B7FF00]">
                  {member.nickname?.charAt(0)?.toUpperCase() || '?'}
                </div>

                <div className="min-w-0">

                  <p className="truncate font-bold">
                    {member.nickname}
                  </p>

                  <p className="mt-1 text-xs capitalize text-[#A4AEA5]">
                    {member.role}
                  </p>

                </div>

              </div>

              <div className="shrink-0 text-right">

                <p className="font-extrabold text-[#B7FF00]">
                  {member.steps}
                </p>

                <p className="text-xs text-[#A4AEA5]">
                  steps
                </p>

              </div>

            </div>

          ))}

          {memberContributions.length === 0 && (
            <p className="rounded-xl border border-white/10 bg-[#0E1410] p-4 text-sm text-[#A4AEA5]">
              Your crew members will appear here.
            </p>
          )}

        </div>

      </div>

      {/* Adventure trail */}

      <div className="mt-9">

        <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
          THE ADVENTURE
        </p>

        <h2 className="mt-2 text-2xl font-extrabold">
          Your journey so far.
        </h2>

        <p className="mt-2 text-sm text-[#A4AEA5]">
          Destinations unlock as your crew collects steps.
        </p>

        <div className="relative mt-7">

          <div className="absolute bottom-8 left-[23px] top-8 w-[2px] bg-white/10" />

          <div className="space-y-6">

            {destinations.map((destination) => {

              const Icon = destination.icon

              const isUnlocked =
                destination.requiredSteps <= totalSteps

              const isNext =
                destination.id === nextDestination?.id

              return (

                <div
                  key={destination.id}
                  className="relative flex gap-4"
                >

                  {/* Destination marker */}

                  <div
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border ${
                      isUnlocked
                        ? 'border-[#B7FF00]/50 bg-[#B7FF00]/10 text-[#B7FF00]'
                        : isNext
                          ? 'border-[#B7FF00] bg-[#101A10] text-[#B7FF00]'
                          : 'border-white/10 bg-[#0E1410] text-[#A4AEA5]/50'
                    }`}
                  >

                    {isUnlocked ? (
                      <Check size={21} />
                    ) : isNext ? (
                      <Icon size={21} />
                    ) : (
                      <LockKeyhole size={19} />
                    )}

                  </div>

                  {/* Destination information */}

                  <div
                    className={`min-w-0 flex-1 rounded-2xl border p-4 ${
                      isNext
                        ? 'border-[#B7FF00]/40 bg-[#101A10]'
                        : isUnlocked
                          ? 'border-white/10 bg-[#0E1410]'
                          : 'border-white/[0.06] bg-[#0E1410]/60'
                    }`}
                  >

                    <div className="flex items-center justify-between gap-2">

                      <h3
                        className={`font-bold ${
                          isUnlocked || isNext
                            ? 'text-[#F4F7F2]'
                            : 'text-[#A4AEA5]'
                        }`}
                      >
                        {destination.name}
                      </h3>

                      {isUnlocked ? (

                        <span className="shrink-0 text-[10px] font-bold text-[#B7FF00]">
                          UNLOCKED
                        </span>

                      ) : isNext ? (

                        <span className="shrink-0 text-[10px] font-bold text-[#B7FF00]">
                          UP NEXT
                        </span>

                      ) : (

                        <LockKeyhole
                          size={14}
                          className="shrink-0 text-[#A4AEA5]/50"
                        />

                      )}

                    </div>

                    <p className="mt-2 text-xs leading-5 text-[#A4AEA5]">
                      {destination.subtitle}
                    </p>

                    <div className="mt-3 flex items-center gap-2">

                      <Footprints
                        size={13}
                        className="text-[#B7FF00]"
                      />

                      <span className="text-xs text-[#A4AEA5]">
                        {destination.requiredSteps} shared steps
                      </span>

                    </div>

                  </div>

                </div>

              )
            })}

          </div>

        </div>

      </div>

      {/* Philosophy card */}

      <div className="mt-9 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
            <Footprints size={21} />
          </div>

          <h3 className="font-bold">
            Move together. Grow together.
          </h3>

        </div>

        <p className="mt-3 text-sm leading-6 text-[#A4AEA5]">
          Some days you do more. Some days you do less.
          Your crew's journey keeps moving, and every
          contribution matters.
        </p>

      </div>

    </section>
  )
}

export default Map
