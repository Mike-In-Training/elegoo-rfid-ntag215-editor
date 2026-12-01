import { useState } from 'react';
import { Github, Moon, Sun } from 'lucide-react';
import { version } from '../../package.json';

const displayVersion = version.replace(/\.0$/, '');

export function Header() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const themeAction = dark ? 'Switch to light theme' : 'Switch to dark theme';

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(!dark);
    try {
      localStorage.setItem('editor-theme', next);
    } catch {
      // The current page can still switch themes when storage is unavailable.
    }
  };

  return (
    <header className="bg-elegoo-blue text-white shadow-lg">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-lg sm:text-xl font-bold leading-tight">Elegoo RFID Tag Editor</h1>
            <p className="text-[11px] sm:text-xs text-blue-200">
              NTAG215 NFC spool tags - v{displayVersion}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeAction}
            title={themeAction}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>
          <a
            href="https://github.com/Mike-In-Training/elegoo-rfid-ntag215-editor"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View this project on GitHub"
            title="View this project on GitHub"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-blue-200 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

