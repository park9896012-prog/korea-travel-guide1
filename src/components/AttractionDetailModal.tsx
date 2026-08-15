import React, { useState } from 'react';
import { Attraction, Language, TransitStep } from '../types';
import { getCategoryIcon, getCategoryColor } from './KoreaInteractiveMap';
import {
  X,
  MapPin,
  Clock,
  Coins,
  Star,
  Plane,
  Train,
  Bus,
  Footprints,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Info,
  Navigation,
  CheckCircle2,
  Share2,
  Check,
  Compass
} from 'lucide-react';

interface AttractionDetailModalProps {
  attraction: Attraction | null;
  currentLanguage: Language;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

export const AttractionDetailModal: React.FC<AttractionDetailModalProps> = ({
  attraction,
  currentLanguage,
  isSaved,
  onClose,
  onToggleSave,
}) => {
  if (!attraction) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'icn' | 'gmp' | 'limousine'>('overview');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const photos = attraction.gallery && attraction.gallery.length > 0 ? attraction.gallery : [attraction.imageUrl];

  const handleCopyShare = () => {
    const text = `${attraction.name[currentLanguage]} - Korea Travel Guide\n${window.location.href}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getTransitStepIcon = (mode: TransitStep['mode']) => {
    switch (mode) {
      case 'arex_express':
      case 'arex_allstop':
      case 'subway':
        return <Train className="w-4 h-4" />;
      case 'bus':
        return <Bus className="w-4 h-4" />;
      case 'walk':
        return <Footprints className="w-4 h-4" />;
      case 'ktx':
        return <Train className="w-4 h-4" />;
      case 'flight':
        return <Plane className="w-4 h-4" />;
      default:
        return <Navigation className="w-4 h-4" />;
    }
  };

  const icnTransit = attraction.transit.icn;
  const gmpTransit = attraction.transit.gmp;
  const limousine = icnTransit.limousineBusOption;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-900 dark:text-white select-text"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Control Bar */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            id="modal-share-btn"
            onClick={handleCopyShare}
            className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition shadow-md"
            title="Share or Copy Link"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            id="modal-bookmark-btn"
            onClick={() => onToggleSave(attraction.id)}
            className={`p-2.5 rounded-full backdrop-blur-md transition shadow-md ${
              isSaved ? 'bg-amber-500 text-white' : 'bg-black/60 hover:bg-black/80 text-white'
            }`}
            title={isSaved ? 'Saved in itinerary' : 'Save to itinerary'}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
          <button
            type="button"
            id="modal-close-btn"
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition shadow-md"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Gallery Area */}
        <div className="relative h-60 sm:h-72 w-full bg-slate-950 shrink-0 overflow-hidden">
          <img
            src={photos[selectedPhotoIndex] || attraction.imageUrl}
            alt={attraction.name[currentLanguage]}
            className="w-full h-full object-cover object-center transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Attraction Headline Info */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className={`px-2.5 py-0.5 rounded-lg text-xs font-bold shadow-md flex items-center gap-1 border ${getCategoryColor(
                  attraction.category
                )}`}
              >
                {getCategoryIcon(attraction.category, 'w-3 h-3')}
                <span className="capitalize">{attraction.category}</span>
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-white/20 backdrop-blur-md">
                {attraction.city[currentLanguage]}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-md">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{attraction.rating}</span>
                <span className="text-slate-300 font-normal">({attraction.reviewCount.toLocaleString()} reviews)</span>
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight drop-shadow">
              {attraction.name[currentLanguage] || attraction.name.en}
            </h2>
          </div>
        </div>

        {/* Tab Navigation Header */}
        <div className="flex items-center gap-2 px-4 sm:px-6 pt-3 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar shrink-0">
          <button
            type="button"
            id="tab-btn-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 rounded-t-lg'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>{currentLanguage === 'ko' ? '명소 소개 & 관람 정보' : 'Overview & Sights'}</span>
          </button>

          <button
            type="button"
            id="tab-btn-icn"
            onClick={() => setActiveTab('icn')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'icn'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 rounded-t-lg'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Plane className="w-4 h-4 text-blue-500" />
            <span>
              {currentLanguage === 'ko' ? '인천공항(ICN) 출발 경로' : 'From Incheon Airport (ICN)'}
            </span>
            <span className="text-[11px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-semibold">
              {icnTransit.durationMinutes}m
            </span>
          </button>

          <button
            type="button"
            id="tab-btn-gmp"
            onClick={() => setActiveTab('gmp')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'gmp'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 rounded-t-lg'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Plane className="w-4 h-4 text-sky-500" />
            <span>
              {currentLanguage === 'ko' ? '김포공항(GMP) 출발 경로' : 'From Gimpo Airport (GMP)'}
            </span>
            <span className="text-[11px] px-1.5 py-0.2 rounded bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 font-semibold">
              {gmpTransit.durationMinutes}m
            </span>
          </button>

          {limousine && (
            <button
              type="button"
              id="tab-btn-limousine"
              onClick={() => setActiveTab('limousine')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                activeTab === 'limousine'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 rounded-t-lg'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Bus className="w-4 h-4 text-emerald-500" />
              <span>{currentLanguage === 'ko' ? '공항 리무진 버스' : 'Airport Limousine'}</span>
            </button>
          )}
        </div>

        {/* Scrollable Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: OVERVIEW & HIGHLIGHTS */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {attraction.tagline[currentLanguage] || attraction.tagline.en}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {attraction.description[currentLanguage] || attraction.description.en}
                </p>
              </div>

              {/* Quick Key Facts Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {currentLanguage === 'ko' ? '운영 시간' : 'Operating Hours'}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                      {attraction.hours[currentLanguage] || attraction.hours.en}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-2.5">
                  <Coins className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {currentLanguage === 'ko' ? '입장료 / 관람료' : 'Admission Fee'}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                      {attraction.fee[currentLanguage] || attraction.fee.en}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {currentLanguage === 'ko' ? '상세 주소' : 'Location Address'}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-2">
                      {attraction.address[currentLanguage] || attraction.address.en}
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlights & Top Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Must-See Highlights */}
                <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 space-y-2.5">
                  <div className="flex items-center gap-2 font-bold text-sm text-blue-700 dark:text-blue-400">
                    <Sparkles className="w-4 h-4" />
                    <span>{currentLanguage === 'ko' ? '주요 관람 포인트 (Highlights)' : 'Must-See Highlights'}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {(attraction.highlights[currentLanguage] || attraction.highlights.en || []).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Helpful Travel Tips */}
                <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/40 space-y-2.5">
                  <div className="flex items-center gap-2 font-bold text-sm text-amber-700 dark:text-amber-400">
                    <Info className="w-4 h-4" />
                    <span>{currentLanguage === 'ko' ? '외국인 여행자 꿀팁 & 유의사항' : 'Traveler Tips & Advice'}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {(attraction.tips[currentLanguage] || attraction.tips.en || []).map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2 & 3: AIRPORT TRANSIT (ICN OR GMP) */}
          {(activeTab === 'icn' || activeTab === 'gmp') && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Route Summary Ribbon */}
              {(() => {
                const transitData = activeTab === 'icn' ? icnTransit : gmpTransit;
                const airportName =
                  activeTab === 'icn'
                    ? currentLanguage === 'ko'
                      ? '인천국제공항 (ICN)'
                      : 'Incheon International Airport (ICN)'
                    : currentLanguage === 'ko'
                    ? '김포국제공항 (GMP)'
                    : 'Gimpo International Airport (GMP)';

                return (
                  <>
                    <div className="p-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-semibold uppercase tracking-wider text-blue-200 flex items-center gap-1.5">
                          <Plane className="w-3.5 h-3.5" />
                          <span>{airportName} → {attraction.name[currentLanguage]}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md">
                          {transitData.transferCount === 0
                            ? currentLanguage === 'ko'
                              ? '환승 0회 (직통)'
                              : '0 Transfers (Direct)'
                            : `${transitData.transferCount} ${currentLanguage === 'ko' ? '회 환승' : 'Transfers'}`}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-white/20 text-xs">
                        <div>
                          <div className="text-blue-200 text-[11px]">
                            {currentLanguage === 'ko' ? '소요 시간' : 'Est. Duration'}
                          </div>
                          <div className="text-base font-extrabold">{transitData.durationFormatted[currentLanguage]}</div>
                        </div>
                        <div>
                          <div className="text-blue-200 text-[11px]">
                            {currentLanguage === 'ko' ? '예상 교통요금' : 'Estimated Fare'}
                          </div>
                          <div className="text-base font-extrabold">{transitData.estimatedFare[currentLanguage]}</div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <div className="text-blue-200 text-[11px]">
                            {currentLanguage === 'ko' ? '추천 이동 수단' : 'Recommended Mode'}
                          </div>
                          <div className="text-xs font-bold line-clamp-1">
                            {transitData.recommendedMode[currentLanguage]}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step Route Timeline */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-blue-500" />
                        <span>{currentLanguage === 'ko' ? '단계별 상세 환승 타임라인' : 'Step-by-Step Route Timeline'}</span>
                      </h4>

                      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
                        {transitData.steps.map((step, idx) => (
                          <div key={idx} className="relative group">
                            {/* Step Number Marker */}
                            <div
                              className="absolute -left-6 top-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
                              style={{ backgroundColor: step.lineColor || '#2563eb' }}
                            >
                              {step.stepNumber}
                            </div>

                            {/* Step Card */}
                            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                                  {getTransitStepIcon(step.mode)}
                                  <span>{step.title[currentLanguage] || step.title.en}</span>
                                </div>
                                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                  ~{step.timeMinutes} {currentLanguage === 'ko' ? '분 소요' : 'min'}
                                </span>
                              </div>

                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                {step.instruction[currentLanguage] || step.instruction.en}
                              </p>

                              {step.lineName && (
                                <div className="pt-1 flex items-center gap-1.5">
                                  <span
                                    className="px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-xs"
                                    style={{ backgroundColor: step.lineColor || '#2563eb' }}
                                  >
                                    {step.lineName}
                                  </span>
                                  {step.transferStation && (
                                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                      → {step.transferStation[currentLanguage]}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Transit Rules & Advice */}
                    {transitData.transitTips && (
                      <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                        <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                          <Info className="w-3.5 h-3.5 text-blue-500" />
                          <span>{currentLanguage === 'ko' ? '환승 팁 & 주의사항' : 'Transit Tips'}</span>
                        </div>
                        <ul className="list-disc pl-4 space-y-1">
                          {(transitData.transitTips[currentLanguage] || transitData.transitTips.en || []).map(
                            (tip, i) => (
                              <li key={i}>{tip}</li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}

          {/* TAB 4: LIMOUSINE BUS ROUTE */}
          {activeTab === 'limousine' && limousine && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-200 flex items-center gap-1.5">
                    <Bus className="w-4 h-4" />
                    <span>{limousine.busName[currentLanguage]}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-white text-emerald-800 shadow">
                    Bus #{limousine.busNumber}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/20 text-xs">
                  <div>
                    <div className="text-emerald-200 text-[11px]">{currentLanguage === 'ko' ? '소요 시간' : 'Duration'}</div>
                    <div className="text-base font-extrabold">{limousine.duration[currentLanguage]}</div>
                  </div>
                  <div>
                    <div className="text-emerald-200 text-[11px]">{currentLanguage === 'ko' ? '편도 요금' : 'Fare'}</div>
                    <div className="text-base font-extrabold">{limousine.fare}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <div className="font-bold text-slate-700 dark:text-slate-300">
                    {currentLanguage === 'ko' ? '인천공항 승차 위치' : 'Boarding Location'}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">
                    {limousine.boardingLocation[currentLanguage]}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <div className="font-bold text-slate-700 dark:text-slate-300">
                    {currentLanguage === 'ko' ? '하차 정류장' : 'Drop-off Location'}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">
                    {limousine.dropoffLocation[currentLanguage]}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-xs text-emerald-800 dark:text-emerald-300">
                {currentLanguage === 'ko'
                  ? '공항 리무진 버스는 환승 없이 한 번에 이동 가능하며, 버스 하부 대형 수하물 트렁크를 이용할 수 있어 무거운 캐리어가 있는 여행자에게 적극 추천합니다.'
                  : 'Airport limousine buses are direct with no transfers and feature dedicated under-bus luggage bays for large suitcases.'}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions: External Map Launchers */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {currentLanguage === 'ko' ? '국내 추천 지도 길찾기 앱:' : 'Open in Map App:'}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={attraction.kakaoMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-bold bg-[#FEE500] text-[#191919] hover:bg-[#FDD835] rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              <span>카카오맵 (KakaoMap)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={attraction.naverMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-bold bg-[#03C75A] text-white hover:bg-[#02B351] rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              <span>네이버 지도 (Naver Map)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={attraction.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
