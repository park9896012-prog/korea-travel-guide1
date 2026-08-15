import React, { useState } from 'react';
import { Attraction, Language } from '../types';
import { Plane, Train, ArrowRight, Clock, Coins, Compass, Sparkles, Navigation } from 'lucide-react';

interface QuickTransitFinderProps {
  attractions: Attraction[];
  currentLanguage: Language;
  onSelectAttraction: (attraction: Attraction) => void;
}

export const QuickTransitFinder: React.FC<QuickTransitFinderProps> = ({
  attractions,
  currentLanguage,
  onSelectAttraction,
}) => {
  const [selectedAirport, setSelectedAirport] = useState<'icn' | 'gmp'>('icn');
  const [selectedAttractionId, setSelectedAttractionId] = useState<string>(attractions[0]?.id || '');

  const currentAttraction = attractions.find((a) => a.id === selectedAttractionId) || attractions[0];
  const transitInfo = currentAttraction?.transit[selectedAirport];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/60 p-5 sm:p-6 text-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <Compass className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">
              {currentLanguage === 'ko'
                ? '공항-관광지 대중교통 빠른 길찾기'
                : currentLanguage === 'zh'
                ? '机场至景点交通速查'
                : currentLanguage === 'ja'
                ? '空港〜観光地アクセス経路検索'
                : currentLanguage === 'es'
                ? 'Buscador Rápido de Rutas desde el Aeropuerto'
                : 'Airport-to-Attraction Transit Navigator'}
            </h3>
            <p className="text-xs text-slate-400">
              {currentLanguage === 'ko'
                ? '도착 공항과 여행지를 선택하면 소요 시간과 최적 환승 경로를 즉시 확인합니다.'
                : 'Select your arrival airport & destination for instantaneous directions.'}
            </p>
          </div>
        </div>

        {/* Airport Selection Toggle */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            type="button"
            id="quick-finder-icn-toggle"
            onClick={() => setSelectedAirport('icn')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedAirport === 'icn'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>ICN (인천공항)</span>
          </button>
          <button
            type="button"
            id="quick-finder-gmp-toggle"
            onClick={() => setSelectedAirport('gmp')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedAirport === 'gmp'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>GMP (김포공항)</span>
          </button>
        </div>
      </div>

      {/* Destination Dropdown & Route Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Attraction Select */}
        <div className="md:col-span-5 space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            {currentLanguage === 'ko' ? '목적지 관광지 선택:' : 'Select Destination:'}
          </label>
          <select
            id="quick-finder-destination-select"
            value={selectedAttractionId}
            onChange={(e) => setSelectedAttractionId(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs sm:text-sm text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <optgroup label="Seoul (서울)">
              {attractions
                .filter((a) => a.region === 'seoul')
                .map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name[currentLanguage] || a.name.en}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Busan (부산)">
              {attractions
                .filter((a) => a.region === 'busan')
                .map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name[currentLanguage] || a.name.en}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Gyeongju (경주)">
              {attractions
                .filter((a) => a.region === 'gyeongju')
                .map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name[currentLanguage] || a.name.en}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Jeju Island (제주도)">
              {attractions
                .filter((a) => a.region === 'jeju')
                .map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name[currentLanguage] || a.name.en}
                  </option>
                ))}
            </optgroup>
          </select>
        </div>

        {/* Route Snapshot Box */}
        {transitInfo && (
          <div className="md:col-span-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-blue-300 font-bold">
                <Train className="w-3.5 h-3.5" />
                <span>{transitInfo.recommendedMode[currentLanguage]}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1 font-extrabold text-white">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  {transitInfo.durationFormatted[currentLanguage]}
                </span>
                <span className="flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-emerald-400" />
                  {transitInfo.estimatedFare[currentLanguage]}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-700 text-[11px] font-semibold text-slate-200">
                  {transitInfo.transferCount === 0
                    ? currentLanguage === 'ko'
                      ? '직통'
                      : 'Direct'
                    : `${transitInfo.transferCount} ${currentLanguage === 'ko' ? '회 환승' : 'Transfers'}`}
                </span>
              </div>
            </div>

            <button
              type="button"
              id="quick-finder-view-details-btn"
              onClick={() => currentAttraction && onSelectAttraction(currentAttraction)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-md shrink-0"
            >
              <span>{currentLanguage === 'ko' ? '상세 경로 보기' : 'View Full Steps'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
