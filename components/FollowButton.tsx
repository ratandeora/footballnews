'use client';

import { useState } from 'react';

export function FollowButton({ small = false }: { small?: boolean }) {
  const [following, setFollowing] = useState(false);
  return (
    <button type="button" className={`btn${small ? ' sm' : ''}${following ? ' ghost' : ''}`} onClick={() => setFollowing((f) => !f)}>
      {following ? 'Following \u2713' : 'Follow'}
    </button>
  );
}
