
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Heart,
  Footprints,
  Sparkles,
  Check,
  RotateCcw,
  Send,
  RefreshCw,
  MessageCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getMyCrew } from '../lib/crewService'

function Comeback() {
  const [previewActive, setPreviewActive] = useState(false)
  const [completed, setCompleted] = useState(false)

  const [crew, setCrew] = useState(null)
  const [members, setMembers] = useState([])
  const [currentMemberId, setCurrentMemberId] = useState(null)

  const [receivedNotes, setReceivedNotes] = useState([])
  const [recipientId, setRecipientId] = useState('')
  const [message, setMessage] = useState('')

  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Load the current crew and its welcome notes.
  async function loadComebackData() {
    try {
      setLoading(true)
      setError('')

      const myCrew = await getMyCrew()

      if (!myCrew) {
        setCrew(null)
        setMembers([])
        setCurrentMemberId(null)
        setReceivedNotes([])
        return
      }

      setCrew(myCrew)
      setMembers(myCrew.members || [])
      setCurrentMemberId(myCrew.id)

      const { data, error: notesError } = await supabase
        .from('welcome_notes')
        .select('*')
        .eq('crew_id', myCrew.crew.id)
        .eq('recipient_id', myCrew.id)
        .order('created_at', { ascending: false })

      if (notesError) throw notesError

      setReceivedNotes(data || [])
    } catch (err) {
      console.error('Comeback data error:', err)
      setError(err.message || 'Could not load your comeback data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComebackData()
  }, [])

  function startPreview() {
    setPreviewActive(true)
    setCompleted(false)
  }

  function resetPreview() {
    setPreviewActive(false)
    setCompleted(false)
  }

  // Send a real welcome note to another member of this crew.
  async function sendWelcomeNote(event) {
    event.preventDefault()

    if (!crew || !currentMemberId) {
      setError('Join a crew before sending a welcome note.')
      return
    }

    if (!recipientId) {
      setError('Please choose a crew member.')
      return
    }

    const trimmedMessage = message.trim()

    if (trimmedMessage.length < 2 || trimmedMessage.length > 300) {
      setError('Your message must contain 2 to 300 characters.')
      return
    }

    try {
      setSending(true)
      setError('')
      setSuccess('')

      const { error: insertError } = await supabase
        .from('welcome_notes')
        .insert({
          crew_id: crew.crew.id,
          sender_id: currentMemberId,
          recipient_id: recipientId,
          message: trimmedMessage,
        })

      if (insertError) throw insertError

      setMessage('')
      setRecipientId('')
      setSuccess('Your welcome note has been sent!')

      await loadComebackData()
    } catch (err) {
      console.error('Welcome note error:', err)
      setError(err.message || 'Could not send your welcome note.')
    } finally {
      setSending(false)
    }
  }

  function getMemberName(memberId) {
    const member = members.find((item) => item.id === memberId)
    return member?.nickname || 'Crew member'
  }

  const availableRecipients = members.filter(
    (member) => member.id !== currentMemberId
  )

  return (
    <section className="pb-8">

      <Link
        to="/"
        className="mb-7 inline-flex items-center gap-2 text-sm text-[#A4AEA5]"
      >
        <ArrowLeft size={17} />
        Back to Home
      </Link>

      <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
        THERE'S ALWAYS A WAY BACK
      </p>

      <h1 className="mt-3 text-3xl font-extrabold">
        Welcome to <span className="text-[#B7FF00]">Comeback Camp.</span>
      </h1>

      <p className="mt-3 text-sm leading-6 text-[#A4AEA5]">
        Been away for a while? That's okay.
        Your journey hasn't ended, and your crew
        is still moving forward with you.
      </p>

      {error && (
        <div className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-5 rounded-xl border border-[#B7FF00]/20 bg-[#B7FF00]/10 p-3 text-sm text-[#B7FF00]">
          {success}
        </div>
      )}

      {/* Demo preview notice */}
      <div className="mt-6 rounded-xl border border-[#B7FF00]/20 bg-[#B7FF00]/5 p-4">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-[#B7FF00]" />
          <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
            DEMO PREVIEW
          </p>
        </div>

        <p className="mt-2 text-xs leading-5 text-[#A4AEA5]">
          Preview what happens after three days away.
          No need to wait three days.
        </p>
      </div>

      {!previewActive && (
        <button
          onClick={startPreview}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] transition hover:bg-[#caff39]"
        >
          <Sparkles size={18} />
          Preview: 3 days away
        </button>
      )}

      {!previewActive && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1410] p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
            <Heart size={24} />
          </div>

          <h2 className="mt-5 text-xl font-bold">
            Taking a break is okay.
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#A4AEA5]">
            Life gets busy. Motivation changes.
            You don't need to make up for missed days.
            Just start with one small movement.
          </p>
        </div>
      )}

      {/* Three-day comeback preview */}
      {previewActive && (
        <div className="mt-7 space-y-5">

          <div className="rounded-2xl border border-[#B7FF00]/30 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5">
            <div className="flex items-center gap-2">
              <Heart size={19} className="text-[#B7FF00]" />
              <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
                YOUR CREW MISSED YOU
              </p>
            </div>

            <h2 className="mt-4 text-2xl font-extrabold">
              Hey, welcome back!
            </h2>

            {receivedNotes.length > 0 ? (
              <div className="mt-4 space-y-3">
                {receivedNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-white/10 bg-black/20 p-3"
                  >
                    <p className="text-sm leading-6 text-[#F4F7F2]">
                      "{note.message}"
                    </p>
                    <p className="mt-2 text-xs text-[#B7FF00]">
                      From {getMemberName(note.sender_id)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm leading-6 text-[#A4AEA5]">
                Your crew is glad you're back. No pressure.
                Let's take one small step together!
              </p>
            )}

            <p className="mt-4 text-xs text-[#A4AEA5]">
              {receivedNotes.length > 0
                ? 'Real welcome notes from your crew.'
                : 'Your crew has not sent you a note yet.'}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0E1410] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B7FF00]/10 text-[#B7FF00]">
                <Footprints size={21} />
              </div>

              <div>
                <p className="font-bold">
                  Your crew journey is still here.
                </p>
                <p className="mt-1 text-xs text-[#A4AEA5]">
                  No progress lost.
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#A4AEA5]">
              Your previous group contributions remain.
              There's no streak penalty and no need to
              catch up with anyone.
            </p>
          </div>

          {/* Comeback move */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#151F16] to-[#0E1410] p-5">
            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              YOUR COMEBACK MOVE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold">
              Just 2 minutes.
            </h2>

            <p className="mt-2 text-sm text-[#A4AEA5]">
              Nothing intense. Just a gentle way to begin again.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">March in Place</h3>
                <span className="text-xs font-bold text-[#B7FF00]">
                  2 MIN
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#A4AEA5]">
                Stand comfortably and gently lift one knee
                at a time. Move at a pace that feels right.
              </p>

              <div className="mt-4 border-t border-white/10 pt-4">
                <p className="text-xs font-bold text-[#B7FF00]">
                  EASIER ALTERNATIVE
                </p>

                <p className="mt-2 text-xs leading-5 text-[#A4AEA5]">
                  March slowly while holding a stable chair,
                  or simply move your feet while seated.
                </p>
              </div>
            </div>

            {!completed ? (
              <button
                onClick={() => setCompleted(true)}
                className="mt-5 w-full rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800]"
              >
                I've completed my comeback move
              </button>
            ) : (
              <div className="mt-5 rounded-xl border border-[#B7FF00]/20 bg-[#B7FF00]/10 p-4">
                <div className="flex items-center gap-2">
                  <Check size={19} className="text-[#B7FF00]" />
                  <p className="font-bold text-[#B7FF00]">
                    You're back. That's what counts!
                  </p>
                </div>

                <p className="mt-2 text-xs leading-5 text-[#A4AEA5]">
                  One small movement is a great way
                  to reconnect with your routine.
                </p>
              </div>
            )}
          </div>

          <button
            onClick={resetPreview}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-semibold text-[#A4AEA5]"
          >
            <RotateCcw size={16} />
            Reset preview
          </button>
        </div>
      )}

      {/* Send a real welcome note */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1410] p-5">
        <div className="flex items-center gap-2">
          <MessageCircle size={19} className="text-[#B7FF00]" />
          <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
            SEND SOME ENCOURAGEMENT
          </p>
        </div>

        <h2 className="mt-3 text-xl font-bold">
          Welcome a friend back.
        </h2>

        {loading ? (
          <p className="mt-4 text-sm text-[#A4AEA5]">
            Loading your crew...
          </p>
        ) : !crew ? (
          <p className="mt-4 text-sm text-[#A4AEA5]">
            Join a crew first to send welcome notes.
          </p>
        ) : availableRecipients.length === 0 ? (
          <p className="mt-4 text-sm text-[#A4AEA5]">
            You need another crew member to send a welcome note.
            Invite a friend to your crew first.
          </p>
        ) : (
          <form onSubmit={sendWelcomeNote} className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-xs text-[#A4AEA5]">
                SEND TO
              </label>

              <select
                value={recipientId}
                onChange={(event) => setRecipientId(event.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-[#101510] p-3 text-sm text-[#F4F7F2] outline-none focus:border-[#B7FF00]/50"
              >
                <option value="">Choose a crew member</option>
                {availableRecipients.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.nickname}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs text-[#A4AEA5]">
                YOUR MESSAGE
              </label>

              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                minLength={2}
                maxLength={300}
                rows={3}
                placeholder="No pressure. We're glad you're back!"
                className="w-full resize-none rounded-xl border border-white/10 bg-[#101510] p-3 text-sm text-[#F4F7F2] outline-none placeholder:text-[#687269] focus:border-[#B7FF00]/50"
              />

              <p className="mt-1 text-right text-xs text-[#A4AEA5]">
                {message.length}/300
              </p>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7FF00] py-4 font-bold text-[#101800] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={17} />
              {sending ? 'Sending...' : 'Send Welcome Note'}
            </button>
          </form>
        )}
      </div>

      {/* Received notes */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E1410] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#B7FF00]">
              YOUR CREW
            </p>
            <h2 className="mt-2 text-xl font-bold">
              Welcome notes.
            </h2>
          </div>

          <button
            onClick={loadComebackData}
            disabled={loading}
            aria-label="Refresh welcome notes"
            className="rounded-xl border border-white/10 p-3 text-[#A4AEA5]"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <p className="mt-5 text-sm text-[#A4AEA5]">
            Loading notes...
          </p>
        ) : receivedNotes.length === 0 ? (
          <p className="mt-5 text-sm leading-6 text-[#A4AEA5]">
            No welcome notes yet. When a friend sends you
            encouragement, it will appear here.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {receivedNotes.map((note) => (
              <div
                key={note.id}
                className="rounded-xl border border-white/10 bg-black/20 p-4"
              >
                <p className="text-sm leading-6 text-[#F4F7F2]">
                  "{note.message}"
                </p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#B7FF00]">
                    From {getMemberName(note.sender_id)}
                  </span>

                  <span className="text-xs text-[#A4AEA5]">
                    {new Date(note.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1410] p-5">
        <p className="text-sm font-bold">
          Every return is progress.
        </p>

        <p className="mt-2 text-sm leading-6 text-[#A4AEA5]">
          You don't have to be perfect to belong here.
          Your crew is moving with you, one step at a time.
        </p>
      </div>

    </section>
  )
}

export default Comeback
