import React from 'react';
import { Sparkles } from 'lucide-react';
import { useMiniCharacters } from '../context/MiniCharacterContext';

interface MiniCharacterToggleProps {
  variant?: 'floating' | 'inline';
  label?: string;
}

export const MiniCharacterToggle: React.FC<MiniCharacterToggleProps> = ({
  variant = 'floating',
  label = 'نمایش کاراکترهای مینیاتوری',
}) => {
  const { showMiniCharacters, toggleMiniCharacters } = useMiniCharacters();

  if (variant === 'inline') {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={showMiniCharacters}
        onClick={toggleMiniCharacters}
        className="w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-between gap-3 text-[#2b091f] dark:text-[#f7eef7] bg-[#faf4f8] dark:bg-[#2b091f] border border-[#e0b1cb] dark:border-[#590d22] cursor-pointer transition-colors hover:border-[#f72585]"
      >
        <span className="flex items-center gap-2">
          <Sparkles size={15} className={showMiniCharacters ? 'text-[#f72585]' : 'text-[#9e7d91]'} />
          <span>{label}</span>
        </span>
        <span
          aria-hidden="true"
          className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 shrink-0 ${
            showMiniCharacters ? 'bg-gradient-to-l from-[#7209b7] to-[#f72585]' : 'bg-[#d4c4cf] dark:bg-[#4a263b]'
          }`}
        >
          <span
            className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
              showMiniCharacters ? 'right-0.5' : 'right-5'
            }`}
          />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={showMiniCharacters}
      aria-label={label}
      title={label}
      onClick={toggleMiniCharacters}
      className="fixed bottom-4 left-4 z-40 px-3 py-2 rounded-full bg-white/95 dark:bg-[#250918]/95 backdrop-blur-md border border-[#ecd3e5] dark:border-[#590d22] shadow-lg shadow-[#7209b7]/10 hover:border-[#f72585] flex items-center gap-2.5 text-xs font-black text-[#38040e] dark:text-white transition-all cursor-pointer"
    >
      <Sparkles
        size={14}
        className={`shrink-0 ${showMiniCharacters ? 'text-[#f72585]' : 'text-[#9e7d91]'}`}
      />
      <span className="hidden sm:inline whitespace-nowrap">کاراکترها</span>
      <span
        aria-hidden="true"
        className={`relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0 ${
          showMiniCharacters ? 'bg-gradient-to-l from-[#7209b7] to-[#f72585]' : 'bg-[#d4c4cf] dark:bg-[#4a263b]'
        }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            showMiniCharacters ? 'right-0.5' : 'right-[18px]'
          }`}
        />
      </span>
    </button>
  );
};
