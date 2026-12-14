import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Delete, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { FAMILY_MEMBERS, GIFT_BUDGET, type MemberId } from '../config/family';
import { ENCRYPTED_DRAW_2026 } from '../data/encryptedDraw';
import { decryptAssignedAngel } from '../lib/vault';

interface AngelAtelierSectionProps {
  currentMemberId: MemberId | null;
  revealedAngelId: MemberId | null;
  onUnlocked: (memberId: MemberId, angelId: MemberId) => void;
  onLock: () => void;
}

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'] as const;

export function AngelAtelierSection({
  currentMemberId,
  revealedAngelId,
  onUnlocked,
  onLock,
}: AngelAtelierSectionProps) {
  const [selectedId, setSelectedId] = useState<MemberId | null>(null);
  const [pin, setPin] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [authError, setAuthError] = useState<string | null>(null);
  const [phase, setPhase] = useState<'idle' | 'revealing'>('idle');
  const [isMasked, setIsMasked] = useState(false);

  const selectedConfig = selectedId
    ? FAMILY_MEMBERS.find((m) => m.id === selectedId) ?? null
    : null;
  const currentConfig = currentMemberId
    ? FAMILY_MEMBERS.find((m) => m.id === currentMemberId) ?? null
    : null;
  const assignedAngelConfig = revealedAngelId
    ? FAMILY_MEMBERS.find((m) => m.id === revealedAngelId) ?? null
    : null;

  const firePrismConfetti = () => {
    confetti({
      particleCount: 55,
      spread: 68,
      startVelocity: 32,
      origin: { y: 0.58 },
      colors: ['#0E1217', '#7DD3FC', '#C4B5FD', '#FDBA74', '#E2E8F0'],
      scalar: 0.85,
      ticks: 170,
    });
  };

  const verifyAndReveal = useCallback(
    (memberId: MemberId, enteredPin: string) => {
      const entry = ENCRYPTED_DRAW_2026[memberId];
      const angelId = decryptAssignedAngel(
        memberId,
        enteredPin,
        entry.salt,
        entry.pinCheck,
        entry.cipherHex
      ) as MemberId | null;

      if (!angelId) {
        setShakeKey((k) => k + 1);
        setAuthError('Code incorrect');
        window.setTimeout(() => setPin(''), 340);
        return;
      }

      setAuthError(null);
      setPhase('revealing');
      window.setTimeout(() => {
        onUnlocked(memberId, angelId);
        setPin('');
        setIsMasked(false);
        setPhase('idle');
        firePrismConfetti();
      }, 950);
    },
    [onUnlocked]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (!selectedId || phase === 'revealing') return;
      setAuthError(null);
      setPin((prev) => {
        if (prev.length >= 4) return prev;
        const next = prev + digit;
        if (next.length === 4) {
          verifyAndReveal(selectedId, next);
        }
        return next;
      });
    },
    [phase, selectedId, verifyAndReveal]
  );

  const handleBackspace = useCallback(() => {
    if (phase === 'revealing') return;
    setAuthError(null);
    setPin((prev) => prev.slice(0, -1));
  }, [phase]);

  useEffect(() => {
    if (!selectedId || currentMemberId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentMemberId, handleBackspace, handleDigit, selectedId]);

  const handleSelectMember = (id: MemberId) => {
    setSelectedId(id);
    setPin('');
    setAuthError(null);
    setPhase('idle');
  };

  return (
    <section
      id="atelier"
      className="flex min-h-[100svh] flex-col items-center justify-center bg-white px-6 py-24 text-[#0E1217]"
    >
      <div className="mx-auto w-full max-w-sm">
        <AnimatePresence mode="wait">
          {!currentConfig && phase !== 'revealing' && (
            <motion.div
              key="pin-entry"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-8 text-center">
                <h2 className="font-display-grotesk text-[1.95rem] leading-tight font-light text-[#0E1217]">
                  {selectedConfig ? (
                    <>
                      Code PIN de <span className="font-bold">{selectedConfig.name}</span>
                    </>
                  ) : (
                    <>
                      Qui <span className="font-bold">es-tu ?</span>
                    </>
                  )}
                </h2>
                {selectedConfig && (
                  <p className="mt-1.5 text-[13px] text-[#8A94A2]">Entre ton code à 4 chiffres</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {FAMILY_MEMBERS.map((member) => {
                  const isPicked = selectedId === member.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => handleSelectMember(member.id)}
                      className={`flex items-center justify-center rounded-2xl border py-4 text-[16px] font-semibold transition-all duration-150 active:scale-95 ${
                        isPicked
                          ? 'border-[#0E1217] bg-[#0E1217] text-white'
                          : 'border-[#E6EBF0] bg-white text-[#0E1217] hover:border-[#0E1217]/40 hover:bg-[#F7F9FC]'
                      }`}
                    >
                      {member.name}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {selectedConfig && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-9"
                  >
                    <motion.div
                      key={shakeKey}
                      animate={authError ? { x: [0, -10, 10, -7, 7, 0] } : { x: 0 }}
                      transition={{ duration: 0.35 }}
                      className="flex items-center justify-center gap-4"
                    >
                      {[0, 1, 2, 3].map((slot) => {
                        const filled = slot < pin.length;
                        return (
                          <motion.div
                            key={slot}
                            animate={filled ? { scale: [1, 1.28, 1] } : { scale: 1 }}
                            transition={{ duration: 0.2 }}
                            className={`h-3.5 w-3.5 rounded-full border transition-colors duration-150 ${
                              filled
                                ? 'border-[#0E1217] bg-[#0E1217]'
                                : 'border-[#CBD5E1] bg-transparent'
                            }`}
                          />
                        );
                      })}
                    </motion.div>

                    <div className="mt-2 h-5 text-center text-[12px] font-medium text-rose-500">
                      {authError ?? ''}
                    </div>

                    <div className="mx-auto mt-4 grid max-w-[264px] grid-cols-3 gap-3">
                      {KEYPAD_KEYS.map((key, idx) => {
                        if (key === '') return <div key={`empty-${idx}`} />;
                        if (key === 'del') {
                          return (
                            <button
                              key="del"
                              type="button"
                              onClick={handleBackspace}
                              aria-label="Effacer"
                              className="flex h-16 w-16 items-center justify-center justify-self-center rounded-full text-[#4E5865] transition hover:bg-[#F4F7FA] active:scale-90"
                            >
                              <Delete className="h-5 w-5" />
                            </button>
                          );
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleDigit(key)}
                            className="font-display-grotesk flex h-16 w-16 items-center justify-center justify-self-center rounded-full border border-[#EDF1F5] bg-[#F8FAFC] text-[22px] font-medium text-[#0E1217] transition hover:border-[#0E1217]/30 hover:bg-[#F1F5F9] active:scale-90 active:bg-[#0E1217] active:text-white"
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {phase === 'revealing' && (
            <motion.div
              key="pin-revealing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.3 }}
              className="flex min-h-[380px] flex-col items-center justify-center text-center"
            >
              <div className="relative flex h-40 w-40 items-center justify-center">
                <motion.div
                  initial={{ scale: 0.25, opacity: 0 }}
                  animate={{ scale: [0.3, 1.35, 1.75], opacity: [0.2, 0.9, 0] }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full blur-2xl"
                  style={{
                    background:
                      'conic-gradient(from 90deg, #93C5FD, #C4B5FD, #FDBA74, #7DD3FC, #93C5FD)',
                  }}
                />
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.6, 1.05, 0.95], opacity: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#E6EBF0] bg-white shadow-[0_12px_40px_rgba(147,197,253,0.45)]"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.9, ease: 'linear', repeat: Infinity }}
                    className="h-5 w-5 rounded-full border-2 border-[#0E1217]/15 border-t-[#0E1217]"
                  />
                </motion.div>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-[13px] font-medium text-[#8A94A2]"
              >
                Révélation...
              </motion.p>
            </motion.div>
          )}

          {currentConfig && assignedAngelConfig && phase === 'idle' && (
            <motion.div
              key="angel-revealed"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            >
              <div className="glacial-prism-wash corner-mark relative overflow-hidden rounded-[28px] border border-[#E6EBF0] px-7 py-12 text-center shadow-[0_24px_60px_-24px_rgba(14,18,23,0.12)]">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  className="text-[12px] font-medium text-[#5B6472]"
                >
                  {currentConfig.name}, ton Ange de Noël est
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.88, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="my-7"
                >
                  <div
                    className={`font-display-grotesk text-[3.5rem] leading-none font-bold text-[#0E1217] transition-all duration-300 sm:text-6xl ${
                      isMasked ? 'blur-xl select-none' : 'blur-0'
                    }`}
                  >
                    {isMasked ? 'Secret' : assignedAngelConfig.name}
                  </div>

                  {!isMasked && (
                    <p className="mt-3 text-[13px] font-medium text-[#5B6472]">
                      {assignedAngelConfig.role} · {GIFT_BUDGET.label}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.36 }}
                  className="mt-8 flex items-center justify-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setIsMasked((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0E1217]/15 bg-white/85 px-4 py-2 text-[12px] font-medium text-[#0E1217] backdrop-blur-sm transition hover:bg-white"
                  >
                    {isMasked ? (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Afficher</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Masquer</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(null);
                      setIsMasked(false);
                      onLock();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1217] px-4 py-2 text-[12px] font-medium text-white transition hover:bg-[#1F2733]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Fermer</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
