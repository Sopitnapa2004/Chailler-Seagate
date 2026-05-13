'use client';

import { useThemeToggle } from '@/hooks/use-theme-toggle';
import { Moon, Sun } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const { isDark, setIsDark } = useThemeToggle();
  return (
    <div className="navbar bg-base-100 shadow-sm justify-between px-6">
      <div className="h-full w-full flex items-center gap-4">
        <Link href="https://fac-int.kor.thai.seagate.com" className="w-[10%]" target="_blank" rel="noreferrer">
          <Image
            src="/anomaly-detection/seagate_logo.png"
            alt="seagate logo"
            width={1000}
            height={1000}
            className="w-full h-full"
          />
        </Link>
        <p className="font-semibold text-xs">ANOMALY DETECTION</p>
      </div>

      <label className="swap swap-rotate">
        <input
          type="checkbox"
          className="theme-controller"
          value="dim"
          checked={isDark}
          onChange={() => setIsDark(!isDark)}
        />
        <Sun className="swap-off" size={20} />
        <Moon className="swap-on" size={20} />
      </label>
    </div>
  );
}
