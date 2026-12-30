
import { supabase } from './supabase'
import { ensureAnonymousUser } from './auth'

// --------------------------------------------------
// 1. CREATE A NEW CREW
// --------------------------------------------------

export async function createCrew(crewName, nickname) {
  await ensureAnonymousUser()

  const { data, error } = await supabase.rpc('create_crew', {
    p_crew_name: crewName,
    p_nickname: nickname,
  })

  if (error) {
    throw error
  }

  return data
}

// --------------------------------------------------
// 2. JOIN AN EXISTING CREW
// --------------------------------------------------

export async function joinCrew(inviteCode, nickname) {
  await ensureAnonymousUser()

  const { data, error } = await supabase.rpc('join_crew', {
    p_invite_code: inviteCode,
    p_nickname: nickname,
  })

  if (error) {
    throw error
  }

  return data
}

// --------------------------------------------------
// 3. GET CURRENT USER'S CREW AND MEMBERS
// --------------------------------------------------

export async function getMyCrew() {
  const user = await ensureAnonymousUser()

  const { data: membership, error: membershipError } =
    await supabase
      .from('crew_members')
      .select(`
        id,
        nickname,
        role,
        crew:crews (
          id,
          name,
          invite_code,
          created_at
        )
      `)
      .eq('user_id', user.id)
      .maybeSingle()

  if (membershipError) {
    throw membershipError
  }

  if (!membership) {
    return null
  }

  const { data: members, error: membersError } =
    await supabase
      .from('crew_members')
      .select('id, nickname, role, joined_at')
      .eq('crew_id', membership.crew.id)
      .order('joined_at', { ascending: true })

  if (membersError) {
    throw membersError
  }

  return {
    ...membership,
    members: members || [],
  }
}

// --------------------------------------------------
// 4. SAVE COMPLETED WORKOUT
// --------------------------------------------------

export async function saveWorkout(durationMinutes, sessionId) {
  await ensureAnonymousUser()

  const { data, error } = await supabase.rpc(
    'save_completed_workout',
    {
      p_duration_minutes: durationMinutes,
      p_client_session_id: sessionId,
    }
  )

  if (error) {
    console.error('Supabase workout save error:', error)
    throw error
  }

  return {
    success: true,
    data,
  }
}
