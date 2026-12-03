import React, { useState } from 'react';
import { AlertTriangle, Lock, Unlock, Eye, EyeOff } from 'lucide-react';
import { ENCRYPTED_TEACHER_HINTS } from '../data/teacherKey';
import { decryptTeacherHints } from '../utils/teacherCrypto';
import { TargetAppId } from '../data/testingTemplates';

interface TeacherKeyPanelProps {
  appId: TargetAppId;
  bannerText: string;
}

export const TeacherKeyPanel: React.FC<TeacherKeyPanelProps> = ({
  appId,
  bannerText,
}) => {
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [unlockedHints, setUnlockedHints] = useState<string[] | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleToggleButton = () => {
    if (unlockedHints) {
      setUnlockedHints(null);
      setIsPromptOpen(false);
      setPassword('');
      setErrorMsg('');
      return;
    }
    setIsPromptOpen((prev) => !prev);
    setErrorMsg('');
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setErrorMsg('Masukkan password guru terlebih dahulu.');
      return;
    }

    setIsUnlocking(true);
    setErrorMsg('');
    try {
      const decrypted = await decryptTeacherHints(
        password,
        ENCRYPTED_TEACHER_HINTS
      );
      setUnlockedHints(decrypted[appId]);
      setIsPromptOpen(false);
      setPassword('');
    } catch {
      setErrorMsg('Password salah. Kunci guru tetap terkunci.');
    } finally {
      setIsUnlocking(false);
    }
  };

  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-950">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-medium">
          <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
          <span>{bannerText}</span>
        </div>
        <button
          type="button"
          onClick={handleToggleButton}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100/60 transition-colors whitespace-nowrap shrink-0"
        >
          {unlockedHints ? (
            <>
              <Unlock className="h-3.5 w-3.5" />
              Kunci Kembali
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5" />
              Kunci Guru
            </>
          )}
        </button>
      </div>

      {isPromptOpen && !unlockedHints && (
        <form
          onSubmit={handleUnlock}
          className="mt-3 border-t border-amber-200 pt-3 space-y-2"
        >
          <label
            htmlFor={`teacher-password-${appId}`}
            className="block text-xs font-medium text-amber-950"
          >
            Password Khusus Guru
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <input
                id={`teacher-password-${appId}`}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Masukkan password guru..."
                autoComplete="off"
                className="w-full min-h-[36px] rounded-lg border border-amber-300 bg-white px-3 py-1.5 pr-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                disabled={isUnlocking}
                className="min-h-[36px] rounded-lg bg-amber-800 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-900 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
              >
                {isUnlocking ? 'Memeriksa...' : 'Buka Kunci'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPromptOpen(false);
                  setPassword('');
                  setErrorMsg('');
                }}
                className="min-h-[36px] rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100/60 transition-colors whitespace-nowrap shrink-0"
              >
                Batal
              </button>
            </div>
          </div>
          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {errorMsg}
            </p>
          )}
        </form>
      )}

      {unlockedHints && (
        <ul className="mt-3 space-y-1.5 border-t border-amber-200 pt-3 text-xs text-amber-900 list-disc pl-5">
          {unlockedHints.map((hint, index) => (
            <li key={index}>{hint}</li>
          ))}
        </ul>
      )}
    </div>
  );
};
