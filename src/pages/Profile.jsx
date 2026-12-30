
import { useCallback, useEffect, useState } from 'react'
import {
  UserRound,
  Users,
  Copy,
  RefreshCw,
  Crown,
  Check,
  AlertCircle,
} from 'lucide-react'

import { getMyCrew } from '../lib/crewService'

function Profile() {
  const [crew, setCrew] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const loadProfile = useCallback(async () => {
    try {
      setError('')

      const data = await getMyCrew()
      setCrew(data)
    } catch (err) {
      console.error('Profile loading error:', err)
      setError(err.message || 'Could not load your profile.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    loadProfile()
  }, [loadProfile])

  async function handleRefresh() {
    setRefreshing(true)
    await loadProfile()
  }

  async function copyInviteCode() {
    if (!crew?.crew?.invite_code) return

    try {
      await navigator.clipboard.writeText(crew.crew.invite_code)
      setCopied(true)

      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Copy error:', err)
      setError('Could not copy the invite code. Please copy it manually.')
    }
  }

  if (loading) {
    return (
      <section className="pb-8">
        <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
          YOUR SPACE
        </p>

        <h1 className="mt-3 text-3xl font-extrabold">
          Your <span className="text-[#B7FF00]">Profile.</span>
        </h1>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1410] p-6">
          <p className="text-sm text-[#A4AEA5]">
            Loading your profile...
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="pb-8">

      {/* Heading */}
      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
        YOUR SPACE
      </p>

      <div className="mt-3 flex items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">
          Your <span className="text-[#B7FF00]">Profile.</span>
        </h1>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          aria-label="Refresh profile"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#A4AEA5] transition hover:border-[#B7FF00]/40 hover:text-[#B7FF00] disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={refreshing ? 'animate-spin' : ''}
          />
        </button>
      </div>

      <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
        Your journey, your people, your progress.
      </p>

      {/* Error message */}
      {error && (
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {crew ? (
        <>
          {/* Member identity */}
          <div className="mt-7 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B7FF00]/10 text-[#B7FF00]">
                <UserRound size={27} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
                  CREW MEMBER
                </p>

                <h2 className="mt-1 truncate text-xl font-extrabold">
                  {crew.nickname}
                </h2>

                <p className="mt-1 text-xs capitalize text-[#A4AEA5]">
                  {crew.role || 'Member'}
                </p>
              </div>
            </div>

          </div>

          {/* Crew information */}
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              YOUR CREW
            </p>

            <h2 className="mt-3 text-2xl font-extrabold">
              {crew.crew?.name || 'Your Crew'}
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
                <Users size={20} />
              </div>

              <div>
                <p className="font-bold">
                  {crew.members?.length || 0} members
                </p>

                <p className="mt-1 text-xs text-[#A4AEA5]">
                  Moving forward together
                </p>
              </div>
            </div>

          </div>

          {/* Invitation code */}
          <div className="mt-5 rounded-2xl border border-[#B7FF00]/20 bg-[#101A10] p-5">

            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              BRING YOUR FRIENDS
            </p>

            <h2 className="mt-2 text-lg font-bold">
              Your crew invite code
            </h2>

            <p className="mt-2 text-xs leading-5 text-[#A4AEA5]">
              Share this code with your friends so they can join your crew.
            </p>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 p-3">

              <span className="min-w-0 flex-1 break-all font-mono text-sm font-bold tracking-wider text-[#F4F7F2]">
                {crew.crew?.invite_code || 'Unavailable'}
              </span>

              <button
                onClick={copyInviteCode}
                disabled={!crew.crew?.invite_code}
                className="flex shrink-0 items-center gap-2 rounded-lg bg-[#B7FF00] px-3 py-2 text-xs font-bold text-[#101800] disabled:opacity-50"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy'}
              </button>

            </div>

          </div>

          {/* Members list */}
          <div className="mt-7">

            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              YOUR PEOPLE
            </p>

            <h2 className="mt-2 text-xl font-extrabold">
              Crew members.
            </h2>

            <div className="mt-4 space-y-3">

              {crew.members?.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0E1410] p-4"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B7FF00]/10 text-[#B7FF00]">
                    <UserRound size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">
                      {member.nickname}
                    </p>

                    <p className="mt-1 text-xs capitalize text-[#A4AEA5]">
                      {member.role || 'Member'}
                    </p>
                  </div>

                  {member.role === 'owner' && (
                    <Crown
                      size={17}
                      className="shrink-0 text-[#B7FF00]"
                    />
                  )}

                </div>
              ))}

            </div>

          </div>

          {/* Philosophy */}
          <div className="mt-7 rounded-2xl border border-white/10 bg-[#0E1410] p-5">

            <h3 className="font-bold">
              Move together. Grow together.
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
              Everyone has their own pace. What matters is that
              you keep showing up for yourself and your crew.
            </p>

          </div>
        </>
      ) : (
        /* No crew state */
        <div className="mt-7 rounded-2xl border border-white/10 bg-[#0E1410] p-6">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
            <Users size={23} />
          </div>

          <h2 className="mt-5 text-xl font-bold">
            You're not in a crew yet.
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
            Create a crew or join your friends to start your shared journey.
          </p>

        </div>
      )}

    </section>
  )
}

export default Profile
