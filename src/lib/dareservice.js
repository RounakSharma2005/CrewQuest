
import { supabase } from './supabase'
import { ensureAnonymousUser } from './auth'
import { getMyCrew } from './crewService'

// Fetch all dares belonging to the current user's crew.
export async function getCrewDares() {
  const user = await ensureAnonymousUser()
  const crew = await getMyCrew()

  if (!crew) {
    throw new Error('You have not joined a crew yet.')
  }

  const { data, error } = await supabase
    .from('dares')
    .select(`
      id,
      crew_id,
      sender_id,
      recipient_id,
      title,
      description,
      status,
      created_at,
      updated_at
    `)
    .eq('crew_id', crew.crew.id)
    .order('created_at', { ascending: false })

  if (error) throw error

  return {
    dares: data || [],
    currentMemberId: crew.id,
    currentUserId: user.id,
    members: crew.members || [],
  }
}

// Send a dare to another crew member.
export async function sendDare(recipientId, title, description) {
  const user = await ensureAnonymousUser()
  const crew = await getMyCrew()

  if (!crew) {
    throw new Error('You have not joined a crew yet.')
  }

  if (!title?.trim() || !description?.trim()) {
    throw new Error('Please enter a title and description.')
  }

  if (recipientId === crew.id) {
    throw new Error('You cannot send a dare to yourself.')
  }

  const { data, error } = await supabase
    .from('dares')
    .insert({
      crew_id: crew.crew.id,
      sender_id: crew.id,
      recipient_id: recipientId,
      title: title.trim(),
      description: description.trim(),
      status: 'pending',
    })
    .select()
    .single()

  if (error) throw error

  return data
}

// Accept, complete, or skip a dare.
export async function updateDareStatus(dareId, newStatus) {
  const allowedStatuses = ['accepted', 'completed', 'skipped']

  if (!allowedStatuses.includes(newStatus)) {
    throw new Error('Invalid dare status.')
  }

  await ensureAnonymousUser()

  const crew = await getMyCrew()

  if (!crew) {
    throw new Error('You have not joined a crew yet.')
  }

  const { data, error } = await supabase
    .from('dares')
    .update({
      status: newStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', dareId)
    .eq('recipient_id', crew.id)
    .eq('crew_id', crew.crew.id)
    .select()
    .single()

  if (error) throw error

  return data
}
