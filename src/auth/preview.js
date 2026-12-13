// Temporary access only. Credentials are intentionally neither checked nor retained.
export function createPreviewUser({ firstName, lastName, username, email, photo } = {}) {
  return {
    id: crypto.randomUUID(),
    firstName: firstName?.trim() || 'Alex',
    lastName: lastName?.trim() || 'P.',
    username: username?.trim() || 'alexp',
    email: email?.trim() || '',
    photo: photo || '',
    bio: '', position: '', jersey: '', role: 'kid',
    completed: {}, progress: {}, rulebooks: [],
    privacy: { showStats: true },
    notifications: { training: true, team: true },
  };
}
