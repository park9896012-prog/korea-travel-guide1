import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Attraction, Language, Region, Category } from './types';
import { allAttractions, regionDetails } from './data/allAttractions';
import { translations, languageOptions } from './data/i18n';
import { KoreaInteractiveMap } from './components/KoreaInteractiveMap';
import { RegionOverviewCard } from './components/RegionOverviewCard';
import { AttractionDetailModal } from './components/AttractionDetailModal';
import { QuickTransitFinder } from './components/QuickTransitFinder';
import { TransitRulesSection } from './components/TransitRulesSection';
import { SavedItineraryDrawer } from './components/SavedItineraryDrawer';
import {
  Globe,
  MapPin,
  Compass,
  Plane,
  Train,
  Bookmark,
  Sun,
  Moon,
  Mail,
  Search,
  ExternalLink,
  ChevronDown,
  Navigation,
  Sparkles,
  PhoneCall,
  Info,
  ShieldCheck,
  Heart,
  Check,
  Languages
} from 'lucide-react';

export default function App() {
  // State: Selected Language (Defaults to English 'en')
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('korea_travel_lang');
    return (saved as Language) || 'en';
  });

  // State: Dark / Light Mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('korea_travel_theme');
    return saved ? saved === 'dark' : true; // default dark for modern immersive map
  });

  // State: Selected Region & Category
  const [selectedRegion, setSelectedRegion] = useState<Region>('all');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // State: Selected Attraction for Detail Modal
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);

  // State: Saved Attractions (Bookmarks)
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('korea_travel_saved_ids');
      return saved ? JSON.parse(saved) : ['gyeongbokgung', 'haeundae_beach', 'bulguksa', 'seongsan_ilchulbong'];
    } catch {
      return ['gyeongbokgung', 'haeundae_beach'];
    }
  });

  // State: Saved Drawer Open
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // State: Language Dropdown Toggle
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  // Close language menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync Theme to HTML class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('korea_travel_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('korea_travel_theme', 'light');
    }
  }, [isDarkMode]);

  // Sync Language
  useEffect(() => {
    localStorage.setItem('korea_travel_lang', currentLanguage);
  }, [currentLanguage]);

  // Sync Saved Ids
  useEffect(() => {
    localStorage.setItem('korea_travel_saved_ids', JSON.stringify(savedIds));
  }, [savedIds]);

  // Toggle Bookmark
  const handleToggleSave = (attractionId: string) => {
    setSavedIds((prev) =>
      prev.includes(attractionId) ? prev.filter((id) => id !== attractionId) : [...prev, attractionId]
    );
  };

  // Saved Attraction Objects
  const savedAttractions = useMemo(() => {
    return allAttractions.filter((a) => savedIds.includes(a.id));
  }, [savedIds]);

  const t = translations[currentLanguage] || translations.en;

  // Title of the site in selected language
  const siteTitleMap: Record<Language, string> = {
    en: 'Korea Travel Guide: Top Attractions & Airport Transit Rules',
    ko: '한국 여행 가이드: 주요 관광 명소 및 공항 환승 규정 안내',
    zh: '韩国旅游指南：顶级必游景点与机场交通全攻略',
    ja: '韓国旅行ガイド：必見観光地＆空港アクセス・交通ルール',
    es: 'Guía de Viaje de Corea: Mejores Atracciones y Reglas de Tránsito',
  };

  const siteSubtitleMap: Record<Language, string> = {
    en: 'Interactive Map, Top Sights in Seoul, Busan, Gyeongju & Jeju, plus step-by-step transit from Incheon (ICN) & Gimpo (GMP) airports.',
    ko: '대한민국 전체 인터랙티브 지도, 서울·부산·경주·제주도 핵심 명소 및 인천·김포공항 대중교통 경로 안내.',
    zh: '全韩国互动探索地图、首尔/釜山/庆州/济州岛核心必游景点及仁川/金浦机场直达交通指南。',
    ja: '韓国全土インタラクティブ地図、ソウル・釜山・慶州・済州島の厳選スポット＆空港アクセス完全ガイド。',
    es: 'Mapa interactivo, mejores destinos en Seúl, Busán, Gyeongju y Jeju, con rutas detalladas desde los aeropuertos ICN y GMP.',
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-300 font-sans`}>
      {/* Sticky Global Navigation Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo & Title */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => {
              setSelectedRegion('all');
              setSelectedCategory('all');
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-red-500 p-0.5 shadow-md flex items-center justify-center text-white">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white line-clamp-1">
                  {siteTitleMap[currentLanguage]}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span>Seoul · Busan · Gyeongju · Jeju</span>
                <span>•</span>
                <span className="text-blue-600 dark:text-blue-400 font-medium">ICN & GMP Transit</span>
              </div>
            </div>
          </div>

          {/* Right Header Controls: Language Selector, Theme, Saved Itinerary */}
          <div className="flex items-center gap-2">
            {/* Language Selector Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                id="language-selector-btn"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 transition shadow-xs"
                title="Select Language / 다국어 선택"
              >
                <span className="text-base leading-none">
                  {languageOptions.find((l) => l.code === currentLanguage)?.flag || '🌐'}
                </span>
                <span className="hidden sm:inline font-semibold">
                  {languageOptions.find((l) => l.code === currentLanguage)?.nativeLabel}
                </span>
                <span className="sm:hidden uppercase font-bold text-[11px]">{currentLanguage}</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-60 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-2 py-1.5 mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-500" />
                    <span>Select Language / 다국어</span>
                  </div>
                  {languageOptions.map((lang) => {
                    const isSelected = currentLanguage === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setCurrentLanguage(lang.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition ${
                          isSelected
                            ? 'bg-blue-600 text-white font-bold shadow-xs'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-base leading-none">{lang.flag}</span>
                          <div className="text-left">
                            <div className="font-semibold">{lang.nativeLabel}</div>
                            <div className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'}`}>
                              {lang.label} ({lang.country})
                            </div>
                          </div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Saved Bookmarks Button */}
            <button
              type="button"
              id="saved-itinerary-drawer-toggle-btn"
              onClick={() => setIsSavedDrawerOpen(true)}
              className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition"
              title="View Saved Itinerary"
            >
              <Bookmark className="w-4 h-4 text-amber-500" />
              {savedIds.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {savedIds.length}
                </span>
              )}
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              id="theme-toggle-btn"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10">
        {/* Top Hero Showcase & Quick Transit Calculator */}
        <section className="space-y-4">
          {/* Quick Multi-Language Selection Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 backdrop-blur-xs shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <Languages className="w-4 h-4 text-blue-500" />
              <span>
                {currentLanguage === 'en' && '🌐 Language / 다국어 언어 선택:'}
                {currentLanguage === 'ko' && '🌐 언어 선택 (Language):'}
                {currentLanguage === 'zh' && '🌐 语言选择 (Language):'}
                {currentLanguage === 'ja' && '🌐 言語選択 (Language):'}
                {currentLanguage === 'es' && '🌐 Seleccionar Idioma:'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {languageOptions.map((lang) => {
                const isActive = currentLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setCurrentLanguage(lang.code)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs ring-2 ring-blue-400/30'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200/60 dark:border-slate-700/60'
                    }`}
                  >
                    <span className="text-sm leading-none">{lang.flag}</span>
                    <span>{lang.nativeLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {siteTitleMap[currentLanguage]}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              {siteSubtitleMap[currentLanguage]}
            </p>
          </div>

          {/* Quick Airport-to-Attraction Transit Navigator */}
          <QuickTransitFinder
            attractions={allAttractions}
            currentLanguage={currentLanguage}
            onSelectAttraction={(attr) => setSelectedAttraction(attr)}
          />
        </section>

        {/* SECTION 1: INTERACTIVE KOREA MAP */}
        <section id="interactive-korea-map-section" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                <MapPin className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {currentLanguage === 'ko'
                  ? '대한민국 전체 지도 & 명소 위치'
                  : currentLanguage === 'zh'
                  ? '韩国全境地图与景点分布'
                  : currentLanguage === 'ja'
                  ? '韓国全土マップ＆観光スポット'
                  : currentLanguage === 'es'
                  ? 'Mapa Interactivo de Corea y Destinos'
                  : 'Interactive South Korea Map & Sight Locations'}
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {currentLanguage === 'ko'
                ? '지도의 권역(서울, 부산, 경주, 제주) 또는 마커를 클릭하세요'
                : 'Click any region or pin marker on map'}
            </span>
          </div>

          {/* Interactive Map Component */}
          <KoreaInteractiveMap
            attractions={allAttractions}
            selectedRegion={selectedRegion}
            selectedCategory={selectedCategory}
            selectedAttractionId={selectedAttraction?.id || null}
            currentLanguage={currentLanguage}
            onSelectRegion={(reg) => {
              setSelectedRegion(reg);
              // Scroll slightly to regional overview card if desired
              const element = document.getElementById('regional-overview-section');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            onSelectAttraction={(attr) => setSelectedAttraction(attr)}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
          />
        </section>

        {/* SECTION 2: SELECTED REGION OVERVIEW & ATTRACTIONS SHOWCASE */}
        <section id="regional-overview-section" className="space-y-4 pt-2">
          <RegionOverviewCard
            region={selectedRegion}
            currentLanguage={currentLanguage}
            attractions={allAttractions}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            savedIds={savedIds}
            onSelectAttraction={(attr) => setSelectedAttraction(attr)}
            onToggleSave={handleToggleSave}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onSearchChange={(q) => setSearchQuery(q)}
          />
        </section>

        {/* SECTION 3: AIRPORT TRANSIT RULES & TRANSIT CARDS GUIDE */}
        <section id="transit-rules-section" className="pt-6 border-t border-slate-200 dark:border-slate-800">
          <TransitRulesSection currentLanguage={currentLanguage} />
        </section>
      </main>

      {/* Global Footer */}
      <footer className="mt-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 py-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-slate-900 dark:text-white text-base">
                <Compass className="w-5 h-5 text-blue-600" />
                <span>{siteTitleMap[currentLanguage]}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg">
                {currentLanguage === 'ko'
                  ? '외국인 관광객을 위한 한국 여행지 추천, 인천·김포공항 대중교통 길찾기, 티머니/와우패스 카드 이용 규칙 안내.'
                  : 'Comprehensive travel navigation & airport transit rules for international travelers exploring South Korea.'}
              </p>
            </div>

            {/* Official Contact Email Box */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <a
                href="mailto:ju9896012@gmail.com"
                id="footer-contact-email-link"
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-850 hover:bg-blue-50 dark:hover:bg-blue-950/60 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center gap-2 shadow-xs"
              >
                <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Contact: ju9896012@gmail.com</span>
              </a>

              <a
                href="tel:1330"
                className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>1330 Helpline</span>
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-slate-600 dark:text-slate-400">Language / 언어:</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {languageOptions.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setCurrentLanguage(lang.code);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                      currentLanguage === lang.code
                        ? 'bg-blue-600 text-white font-bold'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="mr-1">{lang.flag}</span>
                    <span>{lang.nativeLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 text-[11px]">
              <span>© {new Date().getFullYear()} Korea Travel Guide</span>
              <span>•</span>
              <span>ju9896012@gmail.com</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Attraction Detail Modal */}
      <AttractionDetailModal
        attraction={selectedAttraction}
        currentLanguage={currentLanguage}
        isSaved={selectedAttraction ? savedIds.includes(selectedAttraction.id) : false}
        onClose={() => setSelectedAttraction(null)}
        onToggleSave={handleToggleSave}
      />

      {/* Saved Itinerary Drawer */}
      <SavedItineraryDrawer
        isOpen={isSavedDrawerOpen}
        savedAttractions={savedAttractions}
        currentLanguage={currentLanguage}
        onClose={() => setIsSavedDrawerOpen(false)}
        onSelectAttraction={(attr) => setSelectedAttraction(attr)}
        onRemoveSaved={handleToggleSave}
        onClearAll={() => setSavedIds([])}
      />
    </div>
  );
}
