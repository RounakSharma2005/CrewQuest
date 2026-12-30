
import { useEffect, useState } from 'react'
import {
  Send,
  RefreshCw,
  Check,
  X,
  Clock,
  Swords,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react'

import {
  getCrewDares,
  sendDare,
  updateDareStatus,
} from '../lib/dareservice'

function Dares() {
  const [dares, setDares] = useState([])
  const [members, setMembers] = useState([])
  const [currentMemberId, setCurrentMemberId] = useState(null)

  const [recipientId, setRecipientId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const [filter, setFilter] = useState('received')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function loadDares() {
    try {
      setLoading(true)
      setError('')

      const result = await getCrewDares()

      setDares(result.dares)
      setMembers(result.members)
      setCurrentMemberId(result.currentMemberId)
    } catch (err) {
      setError(err.message || 'Could not load dares.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDares()
  }, [])

  async function handleSendDare(event) {
    event.preventDefault()

    try {
      setSending(true)
      setError('')
      setSuccess('')

      await sendDare(recipientId, title, description)

      setTitle('')
      setDescription('')
      setRecipientId('')
      setSuccess('Your dare has been sent!')

      await loadDares()
    } catch (err) {
      setError(err.message || 'Could not send dare.')
    } finally {
      setSending(false)
    }
  }

  async function handleStatusUpdate(dareId, status) {
    try {
      setUpdatingId(dareId)
      setError('')
      setSuccess('')

      await updateDareStatus(dareId, status)

      setSuccess(`Dare ${status} successfully!`)
      await loadDares()
    } catch (err) {
      setError(err.message || 'Could not update dare.')
    } finally {
      setUpdatingId(null)
    }
  }

  const receivedDares = dares.filter(
    (dare) => dare.recipient_id === currentMemberId
  )

  const sentDares = dares.filter(
    (dare) => dare.sender_id === currentMemberId
  )

  const visibleDares =
    filter === 'received' ? receivedDares : sentDares

  function getMemberName(memberId) {
    return members.find((member) => member.id === memberId)?.nickname
      || 'Crew member'
  }

  function statusStyle(status) {
    if (status === 'completed') {
      return 'text-[#B7FF00] bg-[#B7FF00]/10'
    }

    if (status === 'accepted') {
      return 'text-blue-300 bg-blue-300/10'
    }

    if (status === 'skipped') {
      return 'text-[#A4AEA5] bg-white/5'
    }

    return 'text-yellow-300 bg-yellow-300/10'
  }

  return (
    <section className="pb-8">

      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
        FRIENDS MAKE IT FUN
      </p>

      <h1 className="mt-3 text-3xl font-extrabold">
        Dare <span className="text-[#B7FF00]">Cards.</span>
      </h1>

      <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
        Send a small challenge, cheer each other on, and keep moving together.
      </p>

      {error && (
        <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-5 rounded-xl border border-[#B7FF00]/20 bg-[#B7FF00]/10 p-3 text-sm text-[#B7FF00]">
          {success}
        </div>
      )}

      {/* Send a dare */}
      <form
        onSubmit={handleSendDare}
        className="mt-7 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
            <Send size={20} />
          </div>

          <div>
            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              CREATE A DARE
            </p>
            <h2 className="mt-1 text-lg font-bold">
              Challenge a friend.
            </h2>
          </div>
        </div>

        <label className="mt-6 block text-xs font-semibold text-[#A4AEA5]">
          SEND TO
        </label>

        <select
          value={recipientId}
          onChange={(event) => setRecipientId(event.target.value)}
          required
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#0E1410] p-3 text-sm text-[#F4F7F2] outline-none focus:border-[#B7FF00]/50"
        >
          <option value="">Choose a crew member</option>

          {members
            .filter((member) => member.id !== currentMemberId)
            .map((member) => (
              <option key={member.id} value={member.id}>
                {member.nickname}
              </option>
            ))}
        </select>

        <label className="mt-5 block text-xs font-semibold text-[#A4AEA5]">
          DARE TITLE
        </label>

        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          minLength={2}
          maxLength={60}
          placeholder="e.g. 10 squats challenge"
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#0E1410] p-3 text-sm text-[#F4F7F2] outline-none placeholder:text-[#A4AEA5]/50 focus:border-[#B7FF00]/50"
        />

        <label className="mt-5 block text-xs font-semibold text-[#A4AEA5]">
          DESCRIPTION
        </label>

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
          minLength={2}
          maxLength={250}
          rows={3}
          placeholder="A small challenge to get your friend moving..."
          className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#0E1410] p-3 text-sm text-[#F4F7F2] outline-none placeholder:text-[#A4AEA5]/50 focus:border-[#B7FF00]/50"
        />

        <button
          type="submit"
          disabled={sending || members.length < 2}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] transition hover:bg-[#caff39] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send size={17} />
          {sending ? 'Sending...' : 'Send Dare'}
        </button>

        {members.length < 2 && (
          <p className="mt-3 text-center text-xs text-[#A4AEA5]">
            Invite a friend before sending a dare.
          </p>
        )}
      </form>

      {/* Dare list */}
      <div className="mt-9">

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              YOUR CHALLENGES
            </p>
            <h2 className="mt-2 text-2xl font-extrabold">
              Dare activity.
            </h2>
          </div>

          <button
            onClick={loadDares}
            disabled={loading}
            aria-label="Refresh dares"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#A4AEA5] hover:border-[#B7FF00]/40"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            onClick={() => setFilter('received')}
            className={`rounded-xl border p-3 text-sm font-semibold ${
              filter === 'received'
                ? 'border-[#B7FF00]/40 bg-[#B7FF00]/10 text-[#B7FF00]'
                : 'border-white/10 text-[#A4AEA5]'
            }`}
          >
            <ArrowDownLeft size={16} className="mr-1 inline" />
            Received ({receivedDares.length})
          </button>

          <button
            onClick={() => setFilter('sent')}
            className={`rounded-xl border p-3 text-sm font-semibold ${
              filter === 'sent'
                ? 'border-[#B7FF00]/40 bg-[#B7FF00]/10 text-[#B7FF00]'
                : 'border-white/10 text-[#A4AEA5]'
            }`}
          >
            <ArrowUpRight size={16} className="mr-1 inline" />
            Sent ({sentDares.length})
          </button>
        </div>

        {loading ? (
          <p className="mt-8 text-center text-sm text-[#A4AEA5]">
            Loading your dares...
          </p>
        ) : visibleDares.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E1410] p-7 text-center">
            <Swords
              size={30}
              className="mx-auto text-[#B7FF00]"
            />

            <h3 className="mt-4 font-bold">
              No dares here yet.
            </h3>

            <p className="mt-2 text-sm text-[#A4AEA5]">
              {filter === 'received'
                ? 'When a friend challenges you, it will appear here.'
                : 'Send your first dare to get your crew moving.'}
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {visibleDares.map((dare) => {
              const isReceived =
                dare.recipient_id === currentMemberId

              return (
                <article
                  key={dare.id}
                  className="rounded-2xl border border-white/10 bg-[#0E1410] p-5"
                >
                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
                        {isReceived ? 'FROM' : 'SENT TO'}
                      </p>

                      <p className="mt-1 text-sm text-[#A4AEA5]">
                        {getMemberName(
                          isReceived ? dare.sender_id : dare.recipient_id
                        )}
                      </p>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${statusStyle(dare.status)}`}>
                      {dare.status}
                    </span>

                  </div>

                  <h3 className="mt-4 text-lg font-bold">
                    {dare.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
                    {dare.description}
                  </p>

                  <p className="mt-4 flex items-center gap-2 text-xs text-[#A4AEA5]">
                    <Clock size={13} />
                    {new Date(dare.created_at).toLocaleDateString()}
                  </p>

                  {isReceived && dare.status === 'pending' && (
                    <div className="mt-5 grid grid-cols-2 gap-2">

                      <button
                        onClick={() => handleStatusUpdate(dare.id, 'accepted')}
                        disabled={updatingId === dare.id}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#B7FF00] py-3 text-sm font-bold text-[#101800] disabled:opacity-40"
                      >
                        <Check size={16} />
                        Accept
                      </button>

                      <button
                        onClick={() => handleStatusUpdate(dare.id, 'skipped')}
                        disabled={updatingId === dare.id}
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-semibold text-[#A4AEA5] disabled:opacity-40"
                      >
                        <X size={16} />
                        Skip
                      </button>

                    </div>
                  )}

                  {isReceived && dare.status === 'accepted' && (
                    <button
                      onClick={() => handleStatusUpdate(dare.id, 'completed')}
                      disabled={updatingId === dare.id}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7FF00] py-3 text-sm font-bold text-[#101800] disabled:opacity-40"
                    >
                      <Check size={16} />
                      Mark as completed
                    </button>
                  )}

                  {updatingId === dare.id && (
                    <p className="mt-3 text-center text-xs text-[#A4AEA5]">
                      Updating...
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        )}

      </div>

    </section>
  )
}

export default Dares
