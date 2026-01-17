import { CouplesConnectGame } from '@/components/game/couples-connect-game';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background font-body p-4">
      <CouplesConnectGame />
    </main>
  );
}
