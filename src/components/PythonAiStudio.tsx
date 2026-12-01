import { useState } from 'react';
import { Bot, Cpu, Sparkles, Terminal } from 'lucide-react';
import { useSoundWave } from '../context/SoundWaveContext';

interface PythonAnalysisResult {
  track_id?: string;
  title?: string;
  artist?: string;
  genre?: string;
  bpm?: number;
  features?: {
    danceability: number;
    energy: number;
    valence: number;
    acousticness: number;
    spectral_centroid_hz: number;
    harmonic_entropy: number;
  };
  python_engine_version?: string;
  status?: string;
  recommendations?: Array<{ title: string; artist: string; bpm: number }>;
  algorithm?: string;
}

export function PythonAiStudio() {
  const { currentTrack, showToast } = useSoundWave();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PythonAnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<'analysis' | 'recommend'>('analysis');
  const [mood, setMood] = useState('Energetic');

  const runPythonAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/python-engine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyze',
          track_id: currentTrack.id,
          title: currentTrack.title,
          artist: currentTrack.artist,
          genre: currentTrack.genre,
        }),
      });
      const data = (await res.json()) as PythonAnalysisResult;
      setResult(data);
      showToast('Python audio analysis completed');
    } catch {
      showToast('Python backend connection error');
    } finally {
      setLoading(false);
    }
  };

  const runPythonRecommend = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/python-engine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'recommend',
          genre: currentTrack.genre,
          mood,
        }),
      });
      const data = (await res.json()) as PythonAnalysisResult;
      setResult(data);
      showToast('Python recommendation engine ran successfully');
    } catch {
      showToast('Python backend connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl bg-surface border border-primary/40 p-4 lg:p-6 flex flex-col gap-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-headline text-[16px] font-bold text-ink flex items-center gap-2">
              <span>Python AI &amp; Audio Lab</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-mono">
                Python 3.11
              </span>
            </h3>
            <p className="text-[12px] text-ink-2">
              Real-time Python backend service computing spectral features &amp; tempo clustering
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-surface-2">
          <button
            type="button"
            onClick={() => setActiveTab('analysis')}
            className={`px-3 py-1 rounded-md text-[12px] font-medium transition-colors ${
              activeTab === 'analysis' ? 'bg-primary text-on-primary' : 'text-ink-2 hover:text-ink'
            }`}
          >
            Spectral Analysis
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('recommend')}
            className={`px-3 py-1 rounded-md text-[12px] font-medium transition-colors ${
              activeTab === 'recommend' ? 'bg-primary text-on-primary' : 'text-ink-2 hover:text-ink'
            }`}
          >
            AI Recommendations
          </button>
        </div>
      </div>

      {activeTab === 'analysis' ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-semibold text-ink">{currentTrack.title}</p>
              <p className="text-[12px] text-ink-2">
                {currentTrack.artist} · {currentTrack.genre}
              </p>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={runPythonAnalysis}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              <Terminal className="w-4 h-4" />
              <span>{loading ? 'Running Python Script...' : 'Run Python Analysis'}</span>
            </button>
          </div>

          {result?.features && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-line">
              <div className="p-3 rounded-lg bg-surface-2 border border-line">
                <span className="text-[11px] text-ink-2">Danceability</span>
                <p className="font-mono text-[16px] font-bold text-primary tabular-nums">
                  {result.features.danceability}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-2 border border-line">
                <span className="text-[11px] text-ink-2">Energy Score</span>
                <p className="font-mono text-[16px] font-bold text-secondary tabular-nums">
                  {result.features.energy}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-2 border border-line">
                <span className="text-[11px] text-ink-2">Spectral Centroid</span>
                <p className="font-mono text-[16px] font-bold text-tertiary tabular-nums">
                  {result.features.spectral_centroid_hz} Hz
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-2 border border-line">
                <span className="text-[11px] text-ink-2">Computed BPM</span>
                <p className="font-mono text-[16px] font-bold text-success tabular-nums">
                  {result.bpm}
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="mood-select" className="text-[12px] text-ink-2 whitespace-nowrap">
                Target Mood:
              </label>
              <select
                id="mood-select"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="rounded-md bg-surface-2 border border-line px-3 py-1.5 text-[13px] text-ink focus:outline-none focus:border-primary"
              >
                <option value="Energetic">Energetic &amp; Driving</option>
                <option value="Chill">Chill &amp; Melancholic</option>
                <option value="Focus">Late Night Focus</option>
              </select>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={runPythonRecommend}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? 'Executing Python Engine...' : 'Generate Python Playlist'}</span>
            </button>
          </div>

          {result?.recommendations && (
            <div className="flex flex-col gap-2 pt-2 border-t border-line">
              <p className="text-[11px] font-mono text-primary">
                Algorithm: {result.algorithm}
              </p>
              <ul className="flex flex-col gap-1.5">
                {result.recommendations.map((rec) => (
                  <li
                    key={rec.title}
                    className="p-2.5 rounded-lg bg-surface-2 border border-line flex items-center justify-between"
                  >
                    <div>
                      <p className="text-[14px] font-semibold text-ink">{rec.title}</p>
                      <p className="text-[12px] text-ink-2">{rec.artist}</p>
                    </div>
                    <span className="text-[11px] font-mono text-success tabular-nums">
                      {rec.bpm} BPM
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
