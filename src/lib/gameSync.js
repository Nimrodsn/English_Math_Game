import { supabase, getDeviceId } from './supabase'

export async function loadProgress() {
  try {
    const deviceId = getDeviceId()
    const { data, error } = await supabase
      .from('game_progress')
      .select('score, coins, world_progress')
      .eq('device_id', deviceId)
      .single()

    if (error || !data) return null
    return {
      score: data.score,
      coins: data.coins,
      worldProgress: data.world_progress,
    }
  } catch {
    return null
  }
}

export async function saveProgress({ score, coins, worldProgress }) {
  try {
    const deviceId = getDeviceId()
    await supabase.from('game_progress').upsert(
      {
        device_id: deviceId,
        score,
        coins,
        world_progress: worldProgress,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'device_id' }
    )
  } catch {
    // silent fail — localStorage still holds the data
  }
}
