'use client';

import { reachGoal } from '@/lib/analytics';

export default function TrackedLink({ goal, goalParams, href, children, ...props }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => reachGoal(goal, goalParams)}
      {...props}
    >
      {children}
    </a>
  );
}
