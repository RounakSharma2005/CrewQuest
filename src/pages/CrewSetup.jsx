
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Users,
  Plus,
  LogIn,
  Copy,
  Check,
  Share2,
  ArrowRight,
  RefreshCw,
} from 'lucide-react'

import {
  createCrew,
  joinCrew,
  getMyCrew,
} from '../lib/crewService'

function CrewSetup() {
  const { inviteCode } = useParams()

  const [mode, setMode] = useState(
    inviteCode ? 'join' : 'create'
  )

  const [crewName, setCrewName] = useState('')
  const [nickname, setNickname] = useState('')
  const [code, setCode] = useState(inviteCode || '')

  const [myCrew, setMyCrew] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  // Load the current user's existing crew.
  async function loadCrew() {
    setLoading(true)
    setErrorMessage('')

    try {
      const membership = await getMyCrew()
      setMyCrew(membership)
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCrew()
  }, [])

  // Create a new crew.
  async function handleCreate(event) {
    event.preventDefault()

    setErrorMessage('')
    setSuccessMessage('')

    if (crewName.trim().length < 2) {
      setErrorMessage('Crew name must contain at least 2 characters.')
      return
    }

    if (nickname.trim().length < 2) {
      setErrorMessage('Nickname must contain at least 2 characters.')
      return
    }

    setSubmitting(true)

    try {
      const result = await createCrew(
        crewName.trim(),
        nickname.trim()
      )

      setSuccessMessage('Your crew has been created!')

      await loadCrew()
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Join an existing crew.
  async function handleJoin(event) {
    event.preventDefault()

    setErrorMessage('')
    setSuccessMessage('')

    if (!code.trim()) {
      setErrorMessage('Enter your invitation code.')
      return
    }

    if (nickname.trim().length < 2) {
      setErrorMessage('Nickname must contain at least 2 characters.')
      return
    }

    setSubmitting(true)

    try {
      await joinCrew(
        code.trim(),
        nickname.trim()
      )

      setSuccessMessage('You have joined the crew!')

      await loadCrew()
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Build the shareable invitation link.
  const inviteLink = myCrew?.crew?.invite_code
    ? `${window.location.origin}/join/${myCrew.crew.invite_code}`
    : ''

  async function copyInviteLink() {
    if (!inviteLink) return

    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)

      setTimeout(() => setCopied(false), 2000)
    } catch {
      setErrorMessage(
        'Could not copy the link. Please copy it from the address field.'
      )
    }
  }

  async function shareInviteLink() {
    if (!inviteLink) return

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my CrewQuest crew!',
          text: `Let's move forward together on CrewQuest.`,
          url: inviteLink,
        })
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErrorMessage('Unable to share the invitation.')
        }
      }
    } else {
      await copyInviteLink()
    }
  }

  if (loading) {
    return (
      <div className="py-16 text-center">
        <RefreshCw
          className="mx-auto animate-spin text-[#B7FF00]"
          size={25}
        />
        <p className="mt-4 text-sm text-[#A4AEA5]">
          Loading your crew...
        </p>
      </div>
    )
  }

  return (
    <section className="pb-8">

      {/* Heading */}
      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
        YOUR PEOPLE, YOUR JOURNEY
      </p>

      <h1 className="mt-3 text-3xl font-extrabold">
        Move together.
      </h1>

      <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
        Create a crew or join your friends.
        Every little effort counts.
      </p>

      {/* Existing crew */}
      {myCrew?.crew ? (
        <div className="mt-7 space-y-5">

          <div className="rounded-2xl border border-[#B7FF00]/30 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
                <Users size={22} />
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
                  YOUR CREW
                </p>

                <h2 className="mt-1 text-xl font-bold">
                  {myCrew.crew.name}
                </h2>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-xs text-[#A4AEA5]">
                Your nickname
              </p>

              <p className="mt-1 font-semibold">
                {myCrew.nickname}
              </p>

              <p className="mt-3 text-xs text-[#A4AEA5]">
                Your role
              </p>

              <p className="mt-1 font-semibold capitalize">
                {myCrew.role}
              </p>
            </div>

          </div>

{/* Crew members */}
<div className="rounded-2xl border border-white/10 bg-[#0E1410] p-5">

  <div className="flex items-center justify-between">

    <div>
      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
        YOUR PEOPLE
      </p>

      <h3 className="mt-2 text-lg font-bold">
        Crew members
      </h3>
    </div>

    <div className="rounded-xl border border-[#B7FF00]/20 bg-[#B7FF00]/10 px-3 py-2 text-center">

      <p className="text-xl font-extrabold text-[#B7FF00]">
        {myCrew.members?.length || 0}
      </p>

      <p className="text-[10px] text-[#A4AEA5]">
        MEMBERS
      </p>

    </div>

  </div>

  <div className="mt-5 space-y-3">

    {myCrew.members?.map((member, index) => (

      <div
        key={member.id}
        className="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 p-3"
      >

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B7FF00]/10 font-bold text-[#B7FF00]">
            {member.nickname.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="font-semibold">
              {member.nickname}
              {member.id === myCrew.id && (
                <span className="ml-2 text-xs text-[#B7FF00]">
                  You
                </span>
              )}
            </p>

            <p className="mt-1 text-xs capitalize text-[#A4AEA5]">
              {member.role}
            </p>
          </div>

        </div>

        {member.role === 'owner' && (
          <span className="rounded-full border border-[#B7FF00]/20 bg-[#B7FF00]/10 px-3 py-1 text-[10px] font-bold text-[#B7FF00]">
            OWNER
          </span>
        )}

      </div>

    ))}

  </div>

  <p className="mt-4 text-xs text-[#A4AEA5]">
    Every member contributes to the same crew journey.
  </p>

</div>

          {/* Invitation link */}
          {myCrew.role === 'owner' && (
            <div className="rounded-2xl border border-white/10 bg-[#0E1410] p-5">

              <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
                INVITE YOUR FRIENDS
              </p>

              <h3 className="mt-3 text-lg font-bold">
                Your crew is better together.
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
                Share this link with friends so they can
                join your crew.
              </p>

              <div className="mt-4 break-all rounded-xl border border-white/10 bg-black/20 p-3 text-xs text-[#A4AEA5]">
                {inviteLink}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">

                <button
                  onClick={copyInviteLink}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#B7FF00] px-3 py-3 text-sm font-bold text-[#101800]"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy link'}
                </button>

                <button
                  onClick={shareInviteLink}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-3 text-sm font-semibold"
                >
                  <Share2 size={16} />
                  Share
                </button>

              </div>

            </div>
          )}

          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-4 text-sm font-bold"
          >
            Go to Home
            <ArrowRight size={17} />
          </Link>

        </div>
      ) : (

        <>
          {/* Create / Join tabs */}
          <div className="mt-7 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0E1410] p-1">

            <button
              onClick={() => {
                setMode('create')
                setErrorMessage('')
              }}
              className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold ${
                mode === 'create'
                  ? 'bg-[#B7FF00] text-[#101800]'
                  : 'text-[#A4AEA5]'
              }`}
            >
              <Plus size={16} />
              Create crew
            </button>

            <button
              onClick={() => {
                setMode('join')
                setErrorMessage('')
              }}
              className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold ${
                mode === 'join'
                  ? 'bg-[#B7FF00] text-[#101800]'
                  : 'text-[#A4AEA5]'
              }`}
            >
              <LogIn size={16} />
              Join crew
            </button>

          </div>

          {/* Create form */}
          {mode === 'create' && (
            <form
              onSubmit={handleCreate}
              className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5"
            >

              <h2 className="text-xl font-bold">
                Start your own crew.
              </h2>

              <p className="mt-2 text-sm text-[#A4AEA5]">
                Choose a name your friends will recognise.
              </p>

              <label className="mt-6 block text-xs font-semibold text-[#A4AEA5]">
                CREW NAME
              </label>

              <input
                value={crewName}
                onChange={(event) => setCrewName(event.target.value)}
                placeholder="e.g. The Trailblazers"
                maxLength={40}
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-[#F4F7F2] outline-none focus:border-[#B7FF00]"
              />

              <label className="mt-5 block text-xs font-semibold text-[#A4AEA5]">
                YOUR NICKNAME
              </label>

              <input
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                placeholder="What should friends call you?"
                maxLength={24}
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-[#F4F7F2] outline-none focus:border-[#B7FF00]"
              />

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] disabled:opacity-50"
              >
                {submitting ? 'Creating crew...' : 'Create my crew'}
              </button>

            </form>
          )}

          {/* Join form */}
          {mode === 'join' && (
            <form
              onSubmit={handleJoin}
              className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5"
            >

              <h2 className="text-xl font-bold">
                Your friends are waiting.
              </h2>

              <p className="mt-2 text-sm text-[#A4AEA5]">
                Enter the invitation code shared by your friend.
              </p>

              <label className="mt-6 block text-xs font-semibold text-[#A4AEA5]">
                INVITATION CODE
              </label>

              <input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="Enter invitation code"
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-[#F4F7F2] outline-none focus:border-[#B7FF00]"
              />

              <label className="mt-5 block text-xs font-semibold text-[#A4AEA5]">
                YOUR NICKNAME
              </label>

              <input
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                placeholder="What should friends call you?"
                maxLength={24}
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-[#F4F7F2] outline-none focus:border-[#B7FF00]"
              />

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] disabled:opacity-50"
              >
                {submitting ? 'Joining crew...' : 'Join my crew'}
              </button>

            </form>
          )}
        </>
      )}

      {/* Messages */}
      {errorMessage && (
        <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="mt-5 rounded-xl border border-[#B7FF00]/20 bg-[#B7FF00]/10 p-3 text-sm text-[#B7FF00]">
          {successMessage}
        </div>
      )}

      <p className="mt-7 text-center text-xs leading-5 text-[#A4AEA5]">
        No competition. No pressure. Just friends
        moving forward together.
      </p>

    </section>
  )
}

export default CrewSetup
