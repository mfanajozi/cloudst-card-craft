import { useState, useEffect, useRef } from 'react';
import { X, MousePointer, Users, TrendingUp, Calendar } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const mockData = {
  today: { totalClicks: 24, uniqueVisitors: 18, topReferrer: 'Direct', peakDay: 'Today' },
  '7days': { totalClicks: 156, uniqueVisitors: 112, topReferrer: 'LinkedIn', peakDay: 'Jun 12' },
  '30days': { totalClicks: 623, uniqueVisitors: 445, topReferrer: 'Google', peakDay: 'Jun 8' },
  alltime: { totalClicks: 2847, uniqueVisitors: 1982, topReferrer: 'Direct', peakDay: 'Mar 15' },
};

const chartData: Record<string, number[]> = {
  today: [2, 4, 1, 3, 5, 2, 3, 4],
  '7days': [12, 18, 24, 15, 22, 28, 37],
  '30days': [8, 12, 15, 10, 18, 22, 25, 20, 16, 14, 19, 23, 28, 30, 22, 18, 25, 32, 28, 24, 20, 16, 22, 26, 30, 24, 18, 20, 22, 26],
  alltime: [45, 62, 78, 55, 82, 95, 72],
};

type Period = 'today' | '7days' | '30days' | 'alltime';

export default function AnalyticsPanel({ onClose }: Props) {
  const [period, setPeriod] = useState<Period>('7days');
  const [animatedStats, setAnimatedStats] = useState({ totalClicks: 0, uniqueVisitors: 0 });
  const [barHeights, setBarHeights] = useState<number[]>([]);
  const rafRef = useRef<number>(0);

  const data = mockData[period];
  const bars = chartData[period];
  const maxBar = Math.max(...bars);

  useEffect(() => {
    // Animate stats counting up
    const duration = 800;
    const startTime = performance.now();
    const startTotal = animatedStats.totalClicks;
    const startUnique = animatedStats.uniqueVisitors;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        totalClicks: Math.round(startTotal + (data.totalClicks - startTotal) * eased),
        uniqueVisitors: Math.round(startUnique + (data.uniqueVisitors - startUnique) * eased),
      });

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    // Animate bars
    setBarHeights(bars.map(() => 0));
    bars.forEach((val, i) => {
      setTimeout(() => {
        setBarHeights((prev) => {
          const next = [...prev];
          next[i] = val;
          return next;
        });
      }, i * 50);
    });

    return () => cancelAnimationFrame(rafRef.current);
  }, [period]);

  const periods: { key: Period; label: string }[] = [
    { key: 'today', label: 'Today' },
    { key: '7days', label: '7 Days' },
    { key: '30days', label: '30 Days' },
    { key: 'alltime', label: 'All Time' },
  ];

  return (
    <div className="fixed right-0 top-[60px] w-[380px] h-[calc(100vh-60px)] bg-white border-l border-gray-200 shadow-lg z-40 animate-in slide-in-from-right duration-300 overflow-y-auto"
      style={{ animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">Analytics</h2>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X size={18} className="text-gray-500" />
        </button>
      </div>

      {/* Period Pills */}
      <div className="px-5 py-3 flex gap-2 overflow-x-auto">
        {periods.map((p) => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
              period === p.key
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="px-5 py-3 grid grid-cols-2 gap-3">
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <MousePointer size={14} className="text-blue-500" />
            <span className="text-xs text-gray-500">Total Clicks</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{animatedStats.totalClicks}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users size={14} className="text-green-500" />
            <span className="text-xs text-gray-500">Unique Visitors</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{animatedStats.uniqueVisitors}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={14} className="text-purple-500" />
            <span className="text-xs text-gray-500">Top Referrer</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{data.topReferrer}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={14} className="text-orange-500" />
            <span className="text-xs text-gray-500">Peak Day</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{data.peakDay}</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="px-5 py-4">
        <p className="text-sm font-semibold text-gray-700 mb-3">Click Activity</p>
        <div className="flex items-end gap-1 h-32">
          {bars.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
              <div
                className="w-full bg-blue-500 rounded-t transition-all duration-600 ease-out hover:bg-blue-400"
                style={{
                  height: `${(barHeights[i] / maxBar) * 100}%`,
                  minHeight: barHeights[i] > 0 ? 4 : 0,
                }}
              />
              <span className="text-[9px] text-gray-400">{i + 1}</span>
              {/* Tooltip */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {val} clicks
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-5 py-4">
        <p className="text-sm font-semibold text-gray-700 mb-3">Recent Activity</p>
        <div className="space-y-2">
          {[
            { time: '2 min ago', ref: 'Direct', loc: 'Johannesburg, ZA' },
            { time: '15 min ago', ref: 'LinkedIn', loc: 'Cape Town, ZA' },
            { time: '32 min ago', ref: 'Google', loc: 'Pretoria, ZA' },
            { time: '1 hr ago', ref: 'Direct', loc: 'Durban, ZA' },
            { time: '2 hrs ago', ref: 'WhatsApp', loc: 'Port Elizabeth, ZA' },
            { time: '3 hrs ago', ref: 'Email', loc: 'Bloemfontein, ZA' },
            { time: '5 hrs ago', ref: 'LinkedIn', loc: 'Sandton, ZA' },
            { time: '8 hrs ago', ref: 'Direct', loc: 'Midrand, ZA' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <span className="text-[11px] text-gray-400">{item.time}</span>
                <span className="text-xs text-gray-600 ml-2">{item.ref}</span>
              </div>
              <span className="text-[10px] text-gray-400">{item.loc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
