'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function BotMatchPage() {
  const router = useRouter();
  
  return (
    <div className="min-h-screen bg-cyan-50 p-8">
      <Link href="/arena" className="text-blue-600 hover:underline mb-8 inline-block">
        ← Back to Arena
      </Link>
      <h1 className="text-4xl font-bold mb-8">Practice vs Bot</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div onClick={() => router.push('/arena/bot-match/rookie')} className="bg-green-500 text-white p-8 rounded-xl cursor-pointer hover:scale-105 transition">
          <div className="text-6xl mb-4">🤖</div>
          <h2 className="text-2xl font-bold mb-2">Cyber Scout</h2>
          <p>35-45% accuracy</p>
          <button className="mt-4 bg-white text-gray-900 px-6 py-2 rounded-lg font-bold w-full">Challenge</button>
        </div>
        <div onClick={() => router.push('/arena/bot-match/student')} className="bg-blue-500 text-white p-8 rounded-xl cursor-pointer hover:scale-105 transition">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold mb-2">Neural Nexus</h2>
          <p>55-65% accuracy</p>
          <button className="mt-4 bg-white text-gray-900 px-6 py-2 rounded-lg font-bold w-full">Challenge</button>
        </div>
        <div onClick={() => router.push('/arena/bot-match/scholar')} className="bg-yellow-500 text-white p-8 rounded-xl cursor-pointer hover:scale-105 transition">
          <div className="text-6xl mb-4">🎓</div>
          <h2 className="text-2xl font-bold mb-2">Quantum Mind</h2>
          <p>70-80% accuracy</p>
          <button className="mt-4 bg-white text-gray-900 px-6 py-2 rounded-lg font-bold w-full">Challenge</button>
        </div>
      </div>
    </div>
  );
}
