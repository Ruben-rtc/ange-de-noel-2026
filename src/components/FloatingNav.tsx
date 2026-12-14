import { FAMILY_MEMBERS, type MemberId } from '../config/family';

interface FloatingNavProps {
  currentMemberId: MemberId | null;
  isPastHero: boolean;
  onNavigate: (id: string) => void;
}

export function FloatingNav({
  currentMemberId,
  isPastHero,
  onNavigate,
}: FloatingNavProps) {
  const currentMember = currentMemberId
    ? FAMILY_MEMBERS.find((m) => m.id === currentMemberId) ?? null
    : null;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        isPastHero
          ? 'border-b border-[#EDF1F5] bg-white/90 text-[#0E1217] backdrop-blur-md'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-md items-center justify-between px-6">
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="text-left"
        >
          <span className="font-display-grotesk text-[14px] font-semibold tracking-[-0.02em]">
            Noël 2026
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('atelier')}
          className={`text-[12px] font-medium transition ${
            isPastHero
              ? 'text-[#0E1217] hover:opacity-65'
              : 'text-white/90 hover:text-white'
          }`}
        >
          {currentMember ? currentMember.name : 'Code PIN'}
        </button>
      </div>
    </header>
  );
}
