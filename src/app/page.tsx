import { CouplesConnectGame } from '@/components/game/couples-connect-game';
import { I18nProvider } from '@/context/i18n-context';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background font-body p-4">
      <I18nProvider>
        <CouplesConnectGame />
      </I18nProvider>
    </main>
  );
}
