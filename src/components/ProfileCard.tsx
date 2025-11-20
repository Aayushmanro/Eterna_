'use client';

import Image from 'next/image';
import React from 'react';

type Stat = {
  label: string;
  value: string;
  tone?: 'muted' | 'positive' | 'negative' | 'accent';
};

type User = {
  id: string;
  displayName: string;
  username?: string;
  avatarUrl?: string;
  status?: string;
  valuePrimary?: string;
  valueSecondary?: string;
  tags?: string[];
  stats?: Stat[];
  smallBadges?: string[];
};

const toneClass = (tone?: Stat['tone']) => {
  switch (tone) {
    case 'positive':
      return 'text-green-400';
    case 'negative':
      return 'text-red-400';
    case 'accent':
      return 'text-indigo-300';
    default:
      return 'text-zinc-400';
  }
};

export default function ProfileCard({ user }: { user: User }) {
  const avatar = user.avatarUrl || '/images/profile.png';

  return (
    <article className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 text-zinc-100 shadow-lg">
      <div className="flex items-start gap-4">
        <Image
          src={avatar}
          alt={user.displayName}
          width={64}
          height={64}
          className="h-16 w-16 rounded-xl object-cover ring-1 ring-white/10"
        />

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold leading-tight">{user.displayName}</h3>
            {user.status ? (
              <span className="ml-1 rounded-md bg-zinc-800/60 px-2 py-0.5 text-xs text-zinc-300">
                {user.status}
              </span>
            ) : null}
          </div>

          {user.username ? <p className="text-sm text-zinc-400">{user.username}</p> : null}

          <div className="mt-3 flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-sm text-zinc-400">Primary</span>
              <span className="text-base font-medium">{user.valuePrimary}</span>
            </div>

            <div className="flex flex-col">
              <span className="text-sm text-zinc-400">Secondary</span>
              <span className="text-base font-medium text-zinc-300">{user.valueSecondary}</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {user.tags?.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-md bg-zinc-800/50 px-2 py-1 text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2 text-center">
            {(user.stats ?? sampleStats).map((stat) => (
              <div key={stat.label} className="py-1">
                <div className={`text-sm ${toneClass(stat.tone)}`}>{stat.value}</div>
                <div className="text-[11px] text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {user.smallBadges?.map((badge) => (
            <span
              key={badge}
              className="rounded-md bg-zinc-800/60 px-2 py-1 text-xs text-zinc-300"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-lg bg-indigo-600/90 px-3 py-1 text-xs text-white hover:bg-indigo-500">
            Action
          </button>
          <button className="rounded-lg border border-zinc-700 px-3 py-1 text-xs text-zinc-300">
            More
          </button>
        </div>
      </div>
    </article>
  );
}

const sampleStats: Stat[] = [
  { label: 'DS', value: '6%', tone: 'positive' },
  { label: 'Smo', value: '3%', tone: 'muted' },
  { label: 'TX', value: '0%', tone: 'negative' },
  { label: 'F', value: '0%', tone: 'muted' },
];

export const sampleUser: User = {
  id: '6SKS__D9ov',
  displayName: 'FURBABY',
  username: 'FURBABY#1234',
  status: 'MC',
  valuePrimary: '$4.59K',
  valueSecondary: '$3K',
  tags: ['F', 'TX 13'],
  stats: sampleStats,
  smallBadges: ['3/64', '0 SOL'],
};
