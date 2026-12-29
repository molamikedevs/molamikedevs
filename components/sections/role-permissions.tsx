'use client';

import { cn } from 'cn';
import { useRef, useState } from 'react';

import { useTour, type TourStep } from '@/components/common/use-tour';
import {
  estatlyPermissions,
  estatlyRoles,
  type EstatlyRole,
} from '@/constants/index';

const roleSteps: TourStep<EstatlyRole>[] = [
  { at: 1100, value: 'Manager' },
  { at: 2900, value: 'Agent' },
  { at: 4900, value: 'Manager' },
];

// Pick a role and the actions it is not allowed to take are crossed out.
export default function RolePermissions() {
  const container = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState<EstatlyRole>('Admin');
  const stopTour = useTour(container, roleSteps, setRole);

  function pickRole(nextRole: EstatlyRole) {
    stopTour();
    setRole(nextRole);
  }

  return (
    <div ref={container}>
      <div
        role="group"
        aria-label="Choose a role"
        className="flex flex-wrap gap-x-7 gap-y-1 font-serif text-[clamp(1.5rem,2.1vw,2.125rem)] font-bold tracking-[-0.02em]"
      >
        {estatlyRoles.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => pickRole(option)}
            aria-pressed={option === role}
            className={cn(
              'min-h-12 cursor-pointer border-b-4 border-transparent py-1 text-estatly-muted transition-colors duration-200',
              option === role && 'border-estatly-accent text-estatly-accent',
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <ul className="mt-4 text-xl leading-snug font-semibold">
        {estatlyPermissions.map((permission) => {
          const isAllowed = permission.roles.includes(role);

          return (
            <li
              key={permission.action}
              className="border-t border-estatly-border py-2.5"
            >
              <span className="strike" data-struck={!isAllowed}>
                {permission.action}
              </span>
              <span className="sr-only">
                {isAllowed ? ' (allowed)' : ' (not allowed)'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
