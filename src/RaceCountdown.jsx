import { useState, useEffect } from 'react';

export default function RaceCountdown() {
  const [next, setNext] = useState('');

  useEffect(() => {
    const races = [
      { n: 'AUSTRALIAN GP', d: '2026-03-15T15:00:00', f: '' },
      { n: 'BAHRAIN GP', d: '2026-03-29T15:00:00', f: '' },
      { n: 'SAUDI ARABIA GP', d: '2026-04-12T15:00:00', f: '' },
      { n: 'JAPANESE GP', d: '2026-04-26T15:00:00', f: '' },
      { n: 'CHINESE GP', d: '2026-05-10T15:00:00', f: '' },
      { n: 'MIAMI GP', d: '2026-05-24T15:00:00', f: '' },
      { n: 'MONACO GP', d: '2026-06-21T15:00:00', f: '' },
      { n: 'CANADIAN GP', d: '2026-07-19T15:00:00', f: '' },
      { n: 'BRITISH GP', d: '2026-08-16T15:00:00', f: '' },
      { n: 'BELGIAN GP', d: '2026-08-30T15:00:00', f: '' },
      { n: 'ITALIAN GP', d: '2026-10-11T15:00:00', f: '' },
      { n: 'SINGAPORE GP', d: '2026-10-25T15:00:00', f: '' },
      { n: 'US GP', d: '2026-11-08T15:00:00', f: '' },
      { n: 'BRAZILIAN GP', d: '2026-12-06T15:00:00', f: '' },
      { n: 'ABU DHABI GP', d: '2026-12-27T15:00:00', f: '' }
    ];

    const timer = setInterval(() => {
      const now = new Date();
      const nextRace = races.find(r => new Date(r.d) > now);
      
      if (!nextRace) {
        setNext('🏆 2026 SEASON COMPLETE!');
        clearInterval(timer);
        return;
      }

      const diff = new Date(nextRace.d) - now;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setNext(`${nextRace.f} ${nextRace.n}: ${d}D ${h}H ${m}M ${s}S`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl text-center">
      <h2 className="text-xl font-bold text-white mb-2 uppercase"></h2>
      <p className="text-3xl text-red-500 font-bold uppercase tracking-wider">
        {next || 'LOADING...'}
      </p>
    </div>
  );
}