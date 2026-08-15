import React from 'react';
import { Attraction, Language, Region, Category } from '../types';
import { regionDetails } from '../data/allAttractions';
import { getCategoryIcon, getCategoryColor } from './KoreaInteractiveMap';
import {
  Plane,
  Train,
  Clock,
  MapPin,
  Calendar,
  Utensils,
  Lightbulb,
  Compass,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Star,
  ExternalLink,
  ChevronRight,
  Bus,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';

interface RegionOverviewCardProps {
  region: Region;
  currentLanguage: Language;
  attractions: Attraction[];
  selectedCategory: Category;
  searchQuery: string;
  savedIds: string[];
  onSelectAttraction: (attraction: Attraction) => void;
  onToggleSave: (attractionId: string) => void;
  onSelectCategory: (category: Category) => void;
  onSearchChange: (query: string) => void;
}

export const RegionOverviewCard: React.FC<RegionOverviewCardProps> = ({
  region,
  currentLanguage,
  attractions,
  selectedCategory,
  searchQuery,
  savedIds,
  onSelectAttraction,
  onToggleSave,
  onSelectCategory,
  onSearchChange,
}) => {
  const detail = regionDetails[region];

  // Filter attractions in this region based on category and search query
  const filteredList = attractions.filter((item) => {
    const matchRegion = region === 'all' || item.region === region;
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch =
      !q ||
      item.name[currentLanguage]?.toLowerCase().includes(q) ||
      item.name.en?.toLowerCase().includes(q) ||
      item.city[currentLanguage]?.toLowerCase().includes(q) ||
      item.tagline[currentLanguage]?.toLowerCase().includes(q) ||
      item.description[currentLanguage]?.toLowerCase().includes(q);
    return matchRegion && matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Region Showcase Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg">
        {/* Top visual banner */}
        <div className="relative h-56 sm:h-64 lg:h-72 w-full overflow-hidden">
          <img
            src={detail.heroImage}
            alt={detail.name[currentLanguage]}
            className="w-full h-full object-cover object-center filter brightness-90 transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

          {/* Region Badge & Title */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 text-xs font-bold bg-blue-600/90 backdrop-blur-md rounded-full uppercase tracking-wider text-white border border-blue-400/40">
                {detail.badge}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-white/20 backdrop-blur-md rounded-md text-slate-100">
                {detail.koreanName}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
              {detail.name[currentLanguage]}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-medium max-w-3xl mt-1 line-clamp-2">
              {detail.tagline[currentLanguage]}
            </p>
          </div>
        </div>

        {/* Region Narrative & Quick Facts */}
        <div className="p-5 sm:p-7 space-y-6">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {detail.overview[currentLanguage]}
          </p>

          {/* 3-Column Regional Intelligence Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Airport Transit Box */}
            <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 space-y-2">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
                <Plane className="w-4 h-4" />
                <span>{currentLanguage === 'ko' ? '공항 환승 요약' : 'Airport Access'}</span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">ICN: </span>
                  {detail.airportAccess.icn[currentLanguage]}
                </div>
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">GMP: </span>
                  {detail.airportAccess.gmp[currentLanguage]}
                </div>
                <div className="pt-1 text-[11px] font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-1">
                  <Train className="w-3 h-3" />
                  <span>{detail.airportAccess.recommendedMode[currentLanguage]}</span>
                </div>
              </div>
            </div>

            {/* Best Season Box */}
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                <Calendar className="w-4 h-4" />
                <span>{currentLanguage === 'ko' ? '추천 여행 시기 & 날씨' : 'Best Season & Weather'}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {detail.bestSeasons[currentLanguage]}
              </p>
              <div className="pt-1 text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
                {currentLanguage === 'ko' ? '사계절 매력이 뚜렷한 대표 여행지' : 'Pleasant weather and vibrant scenery'}
              </div>
            </div>

            {/* Must-Try Cuisine Box */}
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/50 space-y-2">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
                <Utensils className="w-4 h-4" />
                <span>{currentLanguage === 'ko' ? '지역 대표 미식 (Must-Try)' : 'Local Specialties'}</span>
              </div>
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {detail.mustTryFoods.map((food, idx) => (
                  <div key={idx} className="border-b border-amber-200/40 dark:border-amber-900/30 pb-1 last:border-0 last:pb-0">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {food.name[currentLanguage]}:
                    </span>{' '}
                    <span className="text-[11px]">{food.description[currentLanguage]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Travel Tips Accordion / Chips */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-800 dark:text-slate-200 mb-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>{currentLanguage === 'ko' ? '현지 여행 필수 팁 & 꿀팁' : 'Essential Traveler Tips'}</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-300">
              {detail.travelTips[currentLanguage].map((tip, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Attractions Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>
              {region === 'all'
                ? currentLanguage === 'ko'
                  ? '대한민국 전체 관광지 목록'
                  : 'All Attractions Across South Korea'
                : currentLanguage === 'ko'
                ? `${detail.name.ko} 추천 관광 명소`
                : `${detail.name[currentLanguage]} Top Attractions`}
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
              {filteredList.length} {currentLanguage === 'ko' ? '곳' : 'places'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentLanguage === 'ko'
              ? '카드를 클릭하면 상세 관광 정보 및 인천·김포공항 출발 대중교통 경로를 확인할 수 있습니다.'
              : 'Click any card to inspect full attractions guide and step-by-step airport transit directions.'}
          </p>
        </div>

        {/* Live Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            id="attraction-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              currentLanguage === 'ko'
                ? '명소, 궁궐, 해변 검색...'
                : currentLanguage === 'zh'
                ? '搜索景点、古宫、海滩...'
                : currentLanguage === 'ja'
                ? '観光地、王宮、ビーチを検索...'
                : currentLanguage === 'es'
                ? 'Buscar atracciones, palacios...'
                : 'Search sights, palaces, beaches...'
            }
            className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Attractions Grid Cards */}
      {filteredList.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
          <Compass className="w-12 h-12 mx-auto text-slate-400 mb-3 animate-spin" />
          <p className="text-base font-semibold text-slate-700 dark:text-slate-300">
            {currentLanguage === 'ko' ? '검색된 관광지가 없습니다.' : 'No attractions match your search criteria.'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {currentLanguage === 'ko'
              ? '다른 검색어를 입력하거나 카테고리 필터를 변경해 보세요.'
              : 'Try clearing the search query or selecting a different category.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredList.map((attraction) => {
            const isSaved = savedIds.includes(attraction.id);
            return (
              <div
                key={attraction.id}
                id={`attraction-card-${attraction.id}`}
                className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => onSelectAttraction(attraction)}
              >
                {/* Card Image & Overlay Badges */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                  <img
                    src={attraction.imageUrl}
                    alt={attraction.name[currentLanguage]}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

                  {/* Category Chip Top-Left */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shadow-md flex items-center gap-1 border ${getCategoryColor(
                        attraction.category
                      )}`}
                    >
                      {getCategoryIcon(attraction.category, 'w-3 h-3')}
                      <span className="capitalize">{attraction.category}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-black/60 text-white backdrop-blur-md">
                      {attraction.city[currentLanguage]}
                    </span>
                  </div>

                  {/* Bookmark Button Top-Right */}
                  <button
                    type="button"
                    id={`bookmark-btn-${attraction.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(attraction.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition-all shadow-md ${
                      isSaved
                        ? 'bg-amber-500 text-white ring-2 ring-amber-300'
                        : 'bg-black/50 text-white/80 hover:text-white hover:bg-black/70'
                    }`}
                    title={isSaved ? 'Remove from saved' : 'Save to itinerary'}
                  >
                    {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>

                  {/* Rating Bottom-Left */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-bold drop-shadow">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{attraction.rating}</span>
                    <span className="text-slate-300 font-normal text-[11px]">
                      ({attraction.reviewCount.toLocaleString()})
                    </span>
                  </div>

                  {/* Airport Transit Quick Badge Bottom-Right */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-600/90 text-white text-[10px] font-semibold backdrop-blur-md">
                    <Plane className="w-2.5 h-2.5" />
                    <span>ICN {attraction.transit.icn.durationMinutes}m</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {attraction.name[currentLanguage] || attraction.name.en}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      {attraction.tagline[currentLanguage] || attraction.tagline.en}
                    </p>
                  </div>

                  {/* Key Highlights Pill */}
                  {attraction.highlights[currentLanguage] && attraction.highlights[currentLanguage][0] && (
                    <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/50 text-[11px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{attraction.highlights[currentLanguage][0]}</span>
                    </div>
                  )}

                  {/* Airport Transit Route Summary */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                      <Train className="w-3 h-3 text-blue-500" />
                      <span className="truncate max-w-[170px]">
                        {attraction.transit.icn.recommendedMode[currentLanguage]}
                      </span>
                    </span>
                    <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      {currentLanguage === 'ko' ? '경로 보기' : 'Transit route'}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
