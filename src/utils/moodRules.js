// The "rulebook" for mood matching. Change a rule here and the recommendations change.
// MOODS and PURPOSES say which café vibe tags suit each choice.
export const MOODS = { calm: ['nature', 'minimalist', 'study'], cozy: ['cozy', 'vintage'], lively: ['rooftop', 'aesthetic', 'korean', 'pet'], romantic: ['romantic', 'rooftop'], creative: ['aesthetic', 'vintage', 'korean'] }
export const PURPOSES = { study: ['study'], read: ['study', 'cozy'], work: ['study', 'minimalist'], date: ['romantic', 'rooftop'], friends: ['aesthetic', 'pet', 'rooftop', 'korean'] }

// Tags that LEAN calm or lively. They are tags, not verified facts about noise.
export const CALM_TAGS = ['study', 'nature', 'minimalist']
export const LIVELY_TAGS = ['rooftop', 'aesthetic', 'korean', 'pet']

// Words in the free-text box that point to vibe tags.
export const RULES = [
  { words: ['peaceful', 'quiet', 'calm'], vibes: ['study', 'nature', 'minimalist'] },
  { words: ['green', 'greenery', 'plants', 'garden', 'nature'], vibes: ['nature'] },
  { words: ['read', 'book', 'study', 'work', 'laptop'], vibes: ['study'] },
  { words: ['date', 'romantic'], vibes: ['romantic'] },
  { words: ['cozy', 'cosy', 'warm', 'comfortable', 'comfy'], vibes: ['cozy'] },
  { words: ['rooftop', 'view', 'sunset'], vibes: ['rooftop'] },
  { words: ['aesthetic', 'pretty', 'photos', 'interior', 'interiors'], vibes: ['aesthetic'] },
  { words: ['vintage', 'retro', 'old'], vibes: ['vintage'] },
  { words: ['korean', 'seoul'], vibes: ['korean'] },
  { words: ['pet', 'dog', 'cat'], vibes: ['pet'] },
  { words: ['minimal', 'minimalist', 'clean'], vibes: ['minimalist'] },
]
export const BUDGET_WORDS = ['cheap', 'affordable', 'budget', 'inexpensive']

// Display names for the reasons shown to the user.
export const VIBE_LABELS = { aesthetic: 'Aesthetic', cozy: 'Cozy', nature: 'Nature-inspired', study: 'Study-friendly', korean: 'Korean-themed', vintage: 'Vintage', rooftop: 'Rooftop', romantic: 'Romantic', minimalist: 'Minimalist', pet: 'Pet-friendly' }
