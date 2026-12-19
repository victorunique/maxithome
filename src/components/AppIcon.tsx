import React from 'react';
import * as Icons from 'lucide-react';

interface AppIconProps {
  id: string;
  className?: string;
}

const IMAGE_ICONS = new Map([
  ['clip-bridge', 'clip-bridge.svg'],
  ['comet-sudoku', 'comet-sudoku.svg'],
  ['family-roots', 'family-roots.svg'],
  ['gomoku-arena', 'gomoku-arena.svg'],
  ['jolly-blocks', 'jolly-blocks.png'],
  ['word-glimpse', 'word-glimpse.svg'],
]);

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'maths-quest': Icons.Calculator,
  xherbert: Icons.Bot,
  chess: Icons.Crown,
  uno: Icons.Layers,
  'match-3': Icons.Gem,
  'block-craft': Icons.Box,
  'sky-scape': Icons.Plane,
  talkdrill: Icons.Speech,
  'type-orbit': Icons.Keyboard,
  'party-nest': Icons.PartyPopper,
  metronome: Icons.Metronome,
};

const BG_STYLE_MAP: Record<string, string> = {
  'maths-quest': 'bg-cyan-500/10 text-cyan-500 dark:text-cyan-400',
  xherbert: 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400',
  chess: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
  uno: 'bg-red-500/10 text-red-500 dark:text-red-400',
  'match-3': 'bg-pink-500/10 text-pink-500 dark:text-pink-400',
  'block-craft': 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400',
  'sky-scape': 'bg-sky-500/10 text-sky-500 dark:text-sky-400',
  talkdrill: 'bg-blue-600/10 text-blue-600 dark:text-blue-400',
  'type-orbit': 'bg-cyan-500/10 text-cyan-500 dark:text-cyan-400',
  'party-nest': 'bg-pink-500/10 text-pink-500 dark:text-pink-400',
  metronome: 'bg-blue-600/10 text-blue-600 dark:text-blue-400',
};

export const AppIcon: React.FC<AppIconProps> = ({ id, className = 'w-6 h-6' }) => {
  const image = IMAGE_ICONS.get(id);
  if (image) {
    return (
      <img
        src={`/icons/${image}`}
        alt=""
        className="w-14 h-14 shrink-0 rounded-xl transition-transform duration-300 group-hover:scale-110"
      />
    );
  }

  const IconComponent = ICON_MAP[id] ?? Icons.HelpCircle;
  const bgStyle = BG_STYLE_MAP[id] ?? 'bg-slate-500/10 text-slate-500';

  return (
    <div className={`w-14 h-14 shrink-0 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${bgStyle}`}>
      <IconComponent className={className} />
    </div>
  );
};
