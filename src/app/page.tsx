import { CouplesConnectGame } from '@/components/game/couples-connect-game';
import { I18nProvider } from '@/context/i18n-context';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center font-body p-4 overflow-hidden">
       <Image
        src="https://picsum.photos/seed/romance/1200/1800"
        alt="Subtle romantic background texture"
        fill
        className="object-cover opacity-[0.03]"
        data-ai-hint="love couple"
      />
      <div className="relative z-10 w-full">
        <I18nProvider>
          <CouplesConnectGame />
        </I18nProvider>
      </div>
    </main>
  );
}
