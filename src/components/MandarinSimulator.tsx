import React, { useState } from 'react';
import { hsk1Words, readingSentences, writingCharacters } from '../data/mandarinMockData';

export type ScreenId = 
  | 'onboarding'
  | 'home'
  | 'vocabulary'
  | 'word-detail'
  | 'flashcards'
  | 'flashcards-answer'
  | 'writing'
  | 'writing-practice'
  | 'reading'
  | 'reading-sentences'
  | 'speaking'
  | 'progress'
  | 'reset-dialog'
  | 'settings'
  | 'licenses';

export default function MandarinSimulator() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [dailyTarget, setDailyTarget] = useState<number>(10);
  const [selectedLevel, setSelectedLevel] = useState<string>('HSK 1');
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [audioSpeed, setAudioSpeed] = useState<string>('1.0x');
  const [flashcardIndex, setFlashcardIndex] = useState<number>(0);
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const screens: { id: ScreenId; label: string }[] = [
    { id: 'onboarding', label: '1. Onboarding' },
    { id: 'home', label: '2. Home' },
    { id: 'vocabulary', label: '3. Vocabulary' },
    { id: 'word-detail', label: '4. Word Detail' },
    { id: 'flashcards', label: '5. Flashcards' },
    { id: 'flashcards-answer', label: '6. Flashcard Answer' },
    { id: 'writing', label: '7. Writing' },
    { id: 'writing-practice', label: '8. Writing Practice' },
    { id: 'reading', label: '9. Reading' },
    { id: 'reading-sentences', label: '10. Sentences' },
    { id: 'speaking', label: '11. Speaking' },
    { id: 'progress', label: '12. Progress' },
    { id: 'reset-dialog', label: '13. Reset Dialog' },
    { id: 'settings', label: '14. Settings' },
    { id: 'licenses', label: '15. Licenses' }
  ];

  const currentWord = hsk1Words[flashcardIndex % hsk1Words.length];

  const renderNavbar = (title: string, onBack?: () => void) => (
    <div className="flex items-center justify-between px-4 py-3 bg-[#1e1e1e] text-white border-b border-zinc-800">
      <div className="flex items-center space-x-3">
        {onBack && (
          <button onClick={onBack} className="text-zinc-400 hover:text-white text-lg">←</button>
        )}
        <span className="font-medium text-sm">{title}</span>
      </div>
      <div className="flex items-center space-x-2 text-xs text-zinc-400">
        <span>HSK 1</span>
        <button onClick={() => setActiveScreen('settings')} className="p-1 hover:text-white">⚙️</button>
      </div>
    </div>
  );

  const renderBottomNav = () => (
    <div className="flex justify-around items-center py-2 bg-[#181818] border-t border-zinc-800 text-xs text-zinc-400">
      <button onClick={() => setActiveScreen('home')} className={`flex flex-col items-center ${activeScreen === 'home' ? 'text-red-500' : ''}`}>
        <span>🏠</span><span>Belajar</span>
      </button>
      <button onClick={() => setActiveScreen('vocabulary')} className={`flex flex-col items-center ${activeScreen === 'vocabulary' ? 'text-red-500' : ''}`}>
        <span>📚</span><span>Kosakata</span>
      </button>
      <button onClick={() => setActiveScreen('writing')} className={`flex flex-col items-center ${activeScreen === 'writing' ? 'text-red-500' : ''}`}>
        <span>✍️</span><span>Menulis</span>
      </button>
      <button onClick={() => setActiveScreen('reading')} className={`flex flex-col items-center ${activeScreen === 'reading' ? 'text-red-500' : ''}`}>
        <span>📖</span><span>Membaca</span>
      </button>
      <button onClick={() => setActiveScreen('progress')} className={`flex flex-col items-center ${activeScreen === 'progress' ? 'text-red-500' : ''}`}>
        <span>📊</span><span>Progres</span>
      </button>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 p-4 text-zinc-100">
      <div className="mb-6 text-center max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
          我想学会中文 (Wǒ Xiǎng Xué Zhōngwén) - Simulator
        </h1>
        <p className="text-sm text-zinc-400 mb-4">
          Aplikasi Belajar Mandarin Offline (HSK 1-9) — Jelajahi 15 layar antarmuka Material Design 3 sesuai mockup asli.
        </p>
        
        {/* Screen Selector Toolbar */}
        <div className="flex flex-wrap gap-1 justify-center bg-zinc-900 p-2 rounded-xl border border-zinc-800">
          {screens.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveScreen(s.id)}
              className={`px-2 py-1 text-xs rounded-lg transition-all ${
                activeScreen === s.id
                  ? 'bg-red-600 text-white font-medium shadow'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Phone Frame */}
      <div className="relative w-[360px] h-[720px] bg-[#121212] rounded-[40px] border-4 border-zinc-800 shadow-2xl overflow-hidden flex flex-col justify-between">
        
        {/* Android Status Bar */}
        <div className="flex justify-between items-center px-6 pt-3 pb-1 text-[11px] text-zinc-400 bg-[#121212]">
          <span>3:55</span>
          <div className="w-16 h-4 bg-black rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-2"></div>
          <div className="flex items-center space-x-1">
            <span>5G</span><span>🔋</span>
          </div>
        </div>

        {/* Screen Content Area */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          {activeScreen === 'onboarding' && (
            <div className="p-6 flex flex-col justify-between h-full bg-[#121212] text-white">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-red-500">我想学会中文</h2>
                <p className="text-xs text-zinc-400 mb-6">
                  Belajar menulis, membaca, dan berbicara Mandarin pelan-pelan. Semua tersimpan di perangkat, tanpa internet.
                </p>
                <div className="mb-4">
                  <label className="text-xs text-zinc-400 block mb-2">Mulai dari level berapa?</label>
                  <div className="flex gap-2">
                    {['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setSelectedLevel(lvl)}
                        className={`px-3 py-1.5 text-xs rounded-lg border ${
                          selectedLevel === lvl ? 'bg-red-600 border-red-600 text-white' : 'border-zinc-700 text-zinc-300'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-6">
                  <label className="text-xs text-zinc-400 block mb-2">Target ulasan kata per hari</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[5, 10, 20, 30].map((num) => (
                      <button
                        key={num}
                        onClick={() => setDailyTarget(num)}
                        className={`py-2 text-xs rounded-lg border text-center ${
                          dailyTarget === num ? 'bg-red-600 border-red-600 text-white' : 'border-zinc-700 text-zinc-300'
                        }`}
                      >
                        {num} kata
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveScreen('home')}
                className="w-full py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl shadow transition"
              >
                Mulai belajar
              </button>
            </div>
          )}

          {activeScreen === 'home' && (
            <div className="p-4 flex flex-col space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-semibold text-white">Hari ini</h3>
                  <p className="text-[11px] text-zinc-400">Lanjut pelan-pelan, satu satu goresan.</p>
                </div>
                <button onClick={() => setActiveScreen('settings')} className="text-xs text-zinc-400 p-2">⚙️</button>
              </div>

              <div className="bg-[#1c1c1e] p-4 rounded-xl border border-zinc-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="bg-red-950 text-red-400 text-[10px] px-2 py-0.5 rounded">HSK 1</span>
                  <span className="text-[11px] text-amber-400">Streak 1 hari</span>
                </div>
                <div className="text-xl font-bold text-white mb-1">0 dari 10 kata hari ini</div>
                <p className="text-[11px] text-zinc-400">Belum ada kata yang menunggu ulangan.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setActiveScreen('flashcards')} className="bg-[#1c1c1e] p-4 rounded-xl border border-zinc-800 text-left hover:border-red-600 transition">
                  <div className="text-red-500 mb-1">⭐</div>
                  <div className="text-xs font-bold text-white">Kartu kata</div>
                  <div className="text-[10px] text-zinc-400">Mulai kata baru</div>
                </button>
                <button onClick={() => setActiveScreen('writing')} className="bg-[#1c1c1e] p-4 rounded-xl border border-zinc-800 text-left hover:border-red-600 transition">
                  <div className="text-red-500 mb-1">✍️</div>
                  <div className="text-xs font-bold text-white">Menulis</div>
                  <div className="text-[10px] text-zinc-400">246 karakter</div>
                </button>
                <button onClick={() => setActiveScreen('reading')} className="bg-[#1c1c1e] p-4 rounded-xl border border-zinc-800 text-left hover:border-red-600 transition">
                  <div className="text-red-500 mb-1">📖</div>
                  <div className="text-xs font-bold text-white">Membaca</div>
                  <div className="text-[10px] text-zinc-400">70 pola kalimat</div>
                </button>
                <button onClick={() => setActiveScreen('speaking')} className="bg-[#1c1c1e] p-4 rounded-xl border border-zinc-800 text-left hover:border-red-600 transition">
                  <div className="text-red-500 mb-1">🎙️</div>
                  <div className="text-xs font-bold text-white">Ngomong</div>
                  <div className="text-[10px] text-zinc-400">Dengar lalu tirukan</div>
                </button>
              </div>

              <div className="bg-[#1c1c1e] p-4 rounded-xl border border-zinc-800">
                <div className="text-xs font-semibold text-white mb-2">Level belajar</div>
                <div className="flex gap-2 mb-2">
                  {['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'].map((l) => (
                    <span key={l} className="px-2 py-1 bg-zinc-800 text-[10px] rounded text-zinc-300">{l}</span>
                  ))}
                </div>
                <p className="text-[10px] text-zinc-400">HSK 1: 0 dari 300 kata sudah dianggap hafal.</p>
              </div>
            </div>
          )}

          {activeScreen === 'vocabulary' && (
            <div className="flex flex-col h-full">
              {renderNavbar('Kosakata')}
              <div className="p-3 bg-[#161618] border-b border-zinc-800">
                <input
                  type="text"
                  placeholder="Cari hanzi, pinyin, atau arti"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500"
                />
                <div className="flex gap-1 mt-2 overflow-x-auto pb-1">
                  <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] rounded-md font-medium">Semua</span>
                  <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 text-[10px] rounded-md">HSK 1</span>
                  <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 text-[10px] rounded-md">HSK 2</span>
                  <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 text-[10px] rounded-md">HSK 3</span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-zinc-800">
                {hsk1Words.filter(w => w.hanzi.includes(searchQuery) || w.pinyin.includes(searchQuery) || w.meaning.toLowerCase().includes(searchQuery.toLowerCase())).map((w) => (
                  <div key={w.id} onClick={() => setActiveScreen('word-detail')} className="p-3 flex items-center justify-between hover:bg-zinc-900 cursor-pointer transition">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-white w-8 text-center">{w.hanzi}</span>
                      <div>
                        <div className="text-xs font-medium text-white">{w.pinyin}</div>
                        <div className="text-[10px] text-zinc-400 line-clamp-1">{w.meaning}</div>
                      </div>
                    </div>
                    <span className="text-[9px] bg-red-950 text-red-400 px-1.5 py-0.5 rounded">HSK {w.hsk}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeScreen === 'word-detail' && (
            <div className="flex flex-col h-full bg-[#121212]">
              {renderNavbar('爱', () => setActiveScreen('vocabulary'))}
              <div className="p-6 flex flex-col items-center text-center">
                <span className="text-xs bg-red-950 text-red-400 px-2 py-0.5 rounded mb-4">HSK 1</span>
                <div className="text-6xl font-extrabold text-white mb-2">爱</div>
                <div className="text-sm font-semibold text-red-400 mb-1">ài</div>
                <div className="text-xs text-zinc-400 mb-6">Jenis kata: verba</div>
                <p className="text-xs text-zinc-300 mb-6 bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  to love; to be fond of; to like; inclined (to do sth); to tend to (to)
                </p>
                <div className="flex gap-3 w-full mb-6">
                  <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg flex items-center justify-center gap-1">
                    🔊 Dengar
                  </button>
                  <button className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white text-xs rounded-lg font-medium">
                    Tandai sudah hafal
                  </button>
                </div>
                <div className="w-full text-left bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <div className="text-xs font-semibold text-white mb-2">Karakter</div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-white">爱</span>
                    <div className="text-[11px] text-zinc-400">
                      ài — to love; to be fond of; to like; inclined (to do sth); to tend to (to)
                    </div>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-2">
                    Ketuk karakter untuk latihan menulis. Arti memakai kamus Inggris CC-CEDICT.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'flashcards' && (
            <div className="flex flex-col h-full bg-[#121212] justify-between p-4">
              <div>
                <div className="flex justify-between items-center mb-4 text-xs text-zinc-400">
                  <span>Kartu kata</span>
                  <button onClick={() => setActiveScreen('home')} className="text-zinc-400">✕</button>
                </div>
                <div className="flex justify-between items-center text-xs text-zinc-400 mb-6">
                  <span className="bg-red-950 text-red-400 px-2 py-0.5 rounded">HSK 1</span>
                  <span>Kartu 1 dari 30</span>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-center my-auto">
                <div className="text-6xl font-extrabold text-white mb-4">{currentWord.hanzi}</div>
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg flex items-center gap-1 mb-6">
                  🔊 Dengar
                </button>
                <button
                  onClick={() => setActiveScreen('flashcards-answer')}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl shadow transition"
                >
                  Tampilkan arti
                </button>
              </div>

              <div className="text-center text-[11px] text-zinc-500">
                Ingat artinya? Ketuk tombol di bawah.
              </div>
            </div>
          )}

          {activeScreen === 'flashcards-answer' && (
            <div className="flex flex-col h-full bg-[#121212] justify-between p-4">
              <div>
                <div className="flex justify-between items-center mb-4 text-xs text-zinc-400">
                  <span>Kartu kata</span>
                  <button onClick={() => setActiveScreen('home')} className="text-zinc-400">✕</button>
                </div>
                <div className="flex justify-between items-center text-xs text-zinc-400 mb-4">
                  <span className="bg-red-950 text-red-400 px-2 py-0.5 rounded">HSK 1</span>
                  <span>Kartu 1 dari 30</span>
                </div>
              </div>

              <div className="flex flex-col items-center bg-zinc-900 p-6 rounded-2xl border border-zinc-800 text-center">
                <div className="text-5xl font-extrabold text-white mb-2">{currentWord.hanzi}</div>
                <div className="text-sm font-semibold text-red-400 mb-1">{currentWord.pinyin}</div>
                <div className="text-xs text-zinc-300 mb-4">{currentWord.meaning}</div>
                <div className="text-[10px] text-zinc-400 mb-4">Jenis kata: {currentWord.type}</div>
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg flex items-center gap-1 mb-2">
                  🔊 Dengar
                </button>
              </div>

              <div>
                <div className="text-center text-xs text-zinc-400 mb-3">Seberapa mudah kamu mengingatnya?</div>
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => setActiveScreen('flashcards')} className="py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium rounded-xl">Lupa</button>
                  <button onClick={() => setActiveScreen('flashcards')} className="py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium rounded-xl">Sulit</button>
                  <button onClick={() => setActiveScreen('flashcards')} className="py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-medium rounded-xl">Ingat</button>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'writing' && (
            <div className="flex flex-col h-full bg-[#121212]">
              {renderNavbar('Menulis', () => setActiveScreen('home'))}
              <div className="p-3 bg-zinc-900 border-b border-zinc-800 text-[11px] text-zinc-400">
                HSK 1 belum punya daftar tulis resmi. Karakter di bawah untuk latihan mengenal.
              </div>
              <div className="p-3 flex gap-1 bg-zinc-950 border-b border-zinc-800 overflow-x-auto">
                {['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'].map((l) => (
                  <span key={l} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-[10px] rounded">{l}</span>
                ))}
              </div>
              <div className="p-3 text-[11px] text-zinc-400 border-b border-zinc-800">
                0 dari 246 karakter sudah dikuasai
              </div>
              <div className="flex-1 overflow-y-auto p-4 grid grid-cols-5 gap-3">
                {writingCharacters.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setActiveScreen('writing-practice')}
                    className="flex flex-col items-center justify-center bg-zinc-900 border border-zinc-800 p-3 rounded-xl hover:border-red-600 cursor-pointer transition"
                  >
                    <span className="text-2xl font-bold text-white mb-1">{c.hanzi}</span>
                    <span className="text-[10px] text-zinc-400">{c.pinyin}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeScreen === 'writing-practice' && (
            <div className="flex flex-col h-full bg-[#121212]">
              {renderNavbar('Menulis karakter', () => setActiveScreen('writing'))}
              <div className="p-4 flex flex-col h-full justify-between">
                <div>
                  <div className="text-xs text-zinc-400 mb-2">yī — one; single; a (article)</div>
                  <div className="w-full h-48 bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center justify-center relative overflow-hidden">
                    {/* Simulated stroke grid */}
                    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                      <div className="border-r border-b border-zinc-800"></div>
                      <div className="border-b border-zinc-800"></div>
                      <div className="border-r border-zinc-800"></div>
                      <div></div>
                    </div>
                    <span className="text-7xl font-light text-white z-10">—</span>
                  </div>
                </div>

                <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-white font-medium">Goresan 1 dari 1</span>
                    <span className="text-xs text-red-400 font-medium">Panduan</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg">▶ Contoh</button>
                    <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg">🔄 Ulangi</button>
                  </div>
                  <button onClick={() => setActiveScreen('writing')} className="w-full mt-2 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-lg">
                    Lewati karakter ini
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'reading' && (
            <div className="flex flex-col h-full bg-[#121212]">
              {renderNavbar('Membaca', () => setActiveScreen('home'))}
              <div className="p-3 bg-zinc-900 border-b border-zinc-800 text-[11px] text-zinc-400">
                Baca dulu hanzinya, ketuk untuk memeriksa pinyin dan arti.
              </div>
              <div className="flex gap-1 p-2 bg-zinc-950 border-b border-zinc-800 overflow-x-auto text-[10px]">
                <span className="px-2.5 py-1 bg-red-600 text-white rounded">Kata</span>
                <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded">Kalimat</span>
                <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded">Semua</span>
                <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded">HSK 1</span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-zinc-800">
                {hsk1Words.map((w) => (
                  <div key={w.id} className="p-3 flex items-center justify-between hover:bg-zinc-900">
                    <div>
                      <div className="text-sm font-bold text-white">{w.hanzi}</div>
                      <div className="text-[10px] text-zinc-400">Ketuk untuk melihat arti</div>
                    </div>
                    <span className="text-[9px] bg-red-950 text-red-400 px-1.5 py-0.5 rounded">HSK {w.hsk}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeScreen === 'reading-sentences' && (
            <div className="flex flex-col h-full bg-[#121212]">
              {renderNavbar('Membaca', () => setActiveScreen('reading'))}
              <div className="flex gap-1 p-2 bg-zinc-950 border-b border-zinc-800 text-[10px]">
                <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded">Kata</span>
                <span className="px-2.5 py-1 bg-red-600 text-white rounded">Kalimat</span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-zinc-800">
                {readingSentences.map((s) => (
                  <div key={s.id} className="p-3 flex items-center justify-between hover:bg-zinc-900">
                    <div>
                      <div className="text-xs font-medium text-white mb-1">{s.hanzi}</div>
                      <div className="text-[10px] text-zinc-400">{s.pinyin}</div>
                      <div className="text-[10px] text-zinc-500">{s.meaning}</div>
                    </div>
                    <button className="p-2 bg-zinc-800 hover:bg-zinc-700 text-xs rounded-lg">🔊</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeScreen === 'speaking' && (
            <div className="flex flex-col h-full bg-[#121212] justify-between p-4">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-semibold text-white">🎙️ Latihan ngomong</span>
                  <span className="text-[10px] bg-red-950 text-red-400 px-2 py-0.5 rounded">HSK 1</span>
                </div>
                <p className="text-[11px] text-zinc-400 mb-4">
                  Dengar suaranya, rekam ucapanmu, lalu putar ulang dan bandingkan dengan telingamu sendiri. Belum ada penilaian otomatis.
                </p>
                <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 text-center my-4">
                  <div className="text-4xl font-extrabold text-white mb-2">这边</div>
                  <div className="text-xs font-semibold text-red-400 mb-1">zhèbiān</div>
                  <div className="text-[11px] text-zinc-400 mb-4">this side; here</div>
                  <div className="text-[10px] text-zinc-500">Kata 1 dari 60</div>
                </div>
                <div className="flex gap-2 mb-4">
                  <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg">🔊 Dengar</button>
                  <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-lg">🐢 Lambat</button>
                </div>
              </div>

              <div>
                <button className="w-full py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl shadow mb-3">
                  Mulai merekam
                </button>
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <button className="hover:text-white">← Sebelumnya</button>
                  <button className="hover:text-white">Berikutnya →</button>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'progress' && (
            <div className="flex flex-col h-full bg-[#121212] p-4 overflow-y-auto">
              <h3 className="text-sm font-semibold text-white mb-4">Progres</h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 text-center">
                  <div className="text-lg font-bold text-white">0</div>
                  <div className="text-[10px] text-zinc-400">Hafal</div>
                </div>
                <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 text-center">
                  <div className="text-lg font-bold text-white">0</div>
                  <div className="text-[10px] text-zinc-400">Karakter dikuasai</div>
                </div>
                <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 text-center">
                  <div className="text-lg font-bold text-red-400">1 hari</div>
                  <div className="text-[10px] text-zinc-400">Streak</div>
                </div>
              </div>

              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 mb-4">
                <div className="text-xs font-semibold text-white mb-3">Level kata hafal</div>
                <div className="space-y-2 text-[10px] text-zinc-400">
                  <div>HSK 1: 0/300</div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-red-600 w-0 h-full"></div>
                  </div>
                  <div>HSK 2: 0/200</div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-red-600 w-0 h-full"></div>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <div className="text-xs font-semibold text-white mb-3">Aktivitas 7 hari terakhir</div>
                <div className="flex justify-between text-center text-[10px] text-zinc-500">
                  <span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span className="text-red-400 font-bold">19</span>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'reset-dialog' && (
            <div className="flex flex-col h-full bg-[#121212] p-6 justify-center items-center text-center">
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 w-full max-w-xs shadow-xl">
                <div className="text-base font-bold text-white mb-2">Hapus semua progres?</div>
                <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                  Kata yang sudah hafal, karakter yang dikuasai, dan riwayat harian akan hilang dari perangkat ini. Data pelajaran tetap ada.
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setActiveScreen('settings')} className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium rounded-xl">Batal</button>
                  <button onClick={() => setActiveScreen('settings')} className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl">Hapus</button>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'settings' && (
            <div className="flex flex-col h-full bg-[#121212] p-4 overflow-y-auto">
              {renderNavbar('Pengaturan', () => setActiveScreen('home'))}
              <div className="space-y-4 mt-4">
                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <div className="text-xs font-semibold text-white mb-2">Level belajar</div>
                  <div className="grid grid-cols-4 gap-1">
                    {['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'].map((l) => (
                      <button key={l} className="py-1 bg-zinc-800 hover:bg-red-600 text-[10px] text-white rounded">{l}</button>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <div className="text-xs font-semibold text-white mb-2">Target ulasan kata per hari</div>
                  <div className="grid grid-cols-4 gap-1">
                    {[5, 10, 20, 30].map((n) => (
                      <button key={n} className="py-1 bg-zinc-800 hover:bg-red-600 text-[10px] text-white rounded">{n}</button>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-xs text-white font-medium">Tampilkan pinyin</div>
                      <div className="text-[10px] text-zinc-400">Matikan bila ingin membaca hanzi tanpa bantuan pinyin.</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-red-600" />
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-zinc-800">
                    <div>
                      <div className="text-xs text-white font-medium">Tema gelap</div>
                      <div className="text-[10px] text-zinc-400">Kertas krem untuk terang, tinta gelap untuk malam.</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-red-600" />
                  </div>
                </div>

                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <div className="text-xs text-white font-medium mb-1">Kecepatan suara</div>
                  <div className="text-[10px] text-zinc-400 mb-2">Kecepatan: {audioSpeed}</div>
                  <input type="range" min="0.5" max="1.5" step="0.1" defaultValue="1" className="w-full accent-red-600" />
                </div>

                <div className="space-y-2">
                  <button onClick={() => setActiveScreen('licenses')} className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-left px-4 rounded-xl text-white">
                    Sumber data dan lisensi
                  </button>
                  <button onClick={() => setActiveScreen('reset-dialog')} className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-left px-4 rounded-xl text-red-400">
                    Hapus semua progres
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'licenses' && (
            <div className="flex flex-col h-full bg-[#121212] p-4 overflow-y-auto">
              {renderNavbar('Sumber data dan lisensi', () => setActiveScreen('settings'))}
              <div className="space-y-4 mt-4 text-xs text-zinc-300">
                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <h4 className="font-semibold text-white mb-2">Kosakata dan karakter HSK</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Mengikuti (HSK 考试大纲) (Syllabus for the Chinese Proficiency Test) terbitan November 2025 dan daftar karakter tulis/kenal HSK. Sumber: chioesetest cn serta transkripsi terbuka hsk-3.0-vocabulary-dataset dan hsk-2025-data. Dibaca 18 Desember 2026.
                  </p>
                </div>

                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <h4 className="font-semibold text-white mb-2">Arti kata (bahasa Inggris)</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Arti berasal dari CC-CEDICT (contributor CC-CEDICT dan MDBG, lisensi Creative Commons Attribution-ShareAlike 4.0, https://creativecommons.org/licenses/by-sa/4.0/). Perubahan dilakukan: arti diringkas maksimal 3 definisi dan anotasi classifier dihapus. Data arti yang dibelikan ke aplikasi ini tunduk pada lisensi CC BY-SA 4.0.
                  </p>
                </div>

                <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <h4 className="font-semibold text-white mb-2">Urutan goresan</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Data goresan dari hanzi-writer-data 2.0.1, turunan proyek Make Me a Hanzi, berlisensi Arphic Public License. Data dikonversi dari format JSON ke format aplikasi pada 18 Desember 2026.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        {renderBottomNav()}
      </div>
    </div>
  );
}
