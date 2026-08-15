import React, { useState, useMemo } from 'react';
import { Attraction, Language, Region, Category } from '../types';
import { regionDetails, RegionDetail } from '../data/allAttractions';
import {
  MapPin,
  Compass,
  Plane,
  Train,
  Sparkles,
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Navigation,
  Info,
  ExternalLink,
  ChevronRight,
  Landmark,
  Trees,
  Building2,
  Utensils,
  ShoppingBag,
  Palette
} from 'lucide-react';

interface KoreaInteractiveMapProps {
  attractions: Attraction[];
  selectedRegion: Region;
  selectedCategory: Category;
  selectedAttractionId: string | null;
  currentLanguage: Language;
  onSelectRegion: (region: Region) => void;
  onSelectAttraction: (attraction: Attraction) => void;
  onSelectCategory: (category: Category) => void;
}

// Category icons helper
export const getCategoryIcon = (category: Category, className = 'w-3.5 h-3.5') => {
  switch (category) {
    case 'history':
      return <Landmark className={className} />;
    case 'nature':
      return <Trees className={className} />;
    case 'urban':
      return <Building2 className={className} />;
    case 'food':
      return <Utensils className={className} />;
    case 'shopping':
      return <ShoppingBag className={className} />;
    case 'culture':
      return <Palette className={className} />;
    default:
      return <MapPin className={className} />;
  }
};

export const getCategoryColor = (category: Category) => {
  switch (category) {
    case 'history':
      return 'bg-amber-500 text-white border-amber-600';
    case 'nature':
      return 'bg-emerald-500 text-white border-emerald-600';
    case 'urban':
      return 'bg-blue-500 text-white border-blue-600';
    case 'food':
      return 'bg-orange-500 text-white border-orange-600';
    case 'shopping':
      return 'bg-purple-500 text-white border-purple-600';
    case 'culture':
      return 'bg-pink-500 text-white border-pink-600';
    default:
      return 'bg-slate-700 text-white border-slate-800';
  }
};

/**
 * Mathematically projects Latitude & Longitude to SVG coordinate space [0..1000, 0..1200]
 * South Korea bounding box approx:
 * Lat: 33.0 (South Jeju) to 38.6 (North DMZ/Goseong)
 * Lng: 125.8 (West Coast) to 129.8 (East Coast / Busan / Gyeongju) + Dokdo at 131.86
 */
export function projectCoordinates(lat: number, lng: number): { x: number; y: number } {
  const minLat = 32.8;
  const maxLat = 38.6;
  const minLng = 125.6;
  const maxLng = 129.8;

  // Lng maps to X (horizontal: 80px to 760px)
  const normX = (lng - minLng) / (maxLng - minLng);
  const x = 70 + normX * 680;

  // Lat maps to Y (vertical: inverted, North is top: 60px to 1080px)
  const normY = (maxLat - lat) / (maxLat - minLat);
  const y = 60 + normY * 1020;

  return { x, y };
}

export const KoreaInteractiveMap: React.FC<KoreaInteractiveMapProps> = ({
  attractions,
  selectedRegion,
  selectedCategory,
  selectedAttractionId,
  currentLanguage,
  onSelectRegion,
  onSelectAttraction,
  onSelectCategory,
}) => {
  const [hoveredRegion, setHoveredRegion] = useState<Region | null>(null);
  const [hoveredAttraction, setHoveredAttraction] = useState<Attraction | null>(null);
  const [showTransitNetwork, setShowTransitNetwork] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Filtered attractions based on current region and category
  const filteredAttractions = useMemo(() => {
    return attractions.filter((item) => {
      const matchRegion = selectedRegion === 'all' || item.region === selectedRegion;
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchRegion && matchCategory;
    });
  }, [attractions, selectedRegion, selectedCategory]);

  // Attraction counts per region
  const regionCounts = useMemo(() => {
    return {
      all: attractions.length,
      seoul: attractions.filter((a) => a.region === 'seoul').length,
      busan: attractions.filter((a) => a.region === 'busan').length,
      gyeongju: attractions.filter((a) => a.region === 'gyeongju').length,
      jeju: attractions.filter((a) => a.region === 'jeju').length,
    };
  }, [attractions]);

  // Airport coordinates projected
  const icnPos = projectCoordinates(37.4602, 126.4407); // Incheon Airport
  const gmpPos = projectCoordinates(37.5583, 126.7906); // Gimpo Airport
  const seoulPos = projectCoordinates(37.5665, 126.9780); // Seoul Station
  const busanPos = projectCoordinates(35.1796, 129.0756); // Busan
  const gyeongjuPos = projectCoordinates(35.8562, 129.2247); // Gyeongju
  const jejuPos = projectCoordinates(33.5104, 126.4913); // Jeju Airport

  // Handle zoom
  const handleZoom = (delta: number) => {
    setZoomLevel((prev) => Math.min(Math.max(prev + delta, 0.8), 2.5));
  };

  const handleReset = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    onSelectRegion('all');
  };

  // Focus on specific region
  const handleRegionClick = (reg: Region) => {
    onSelectRegion(reg);
    if (reg === 'seoul') {
      setZoomLevel(1.5);
      setPanOffset({ x: 120, y: 220 });
    } else if (reg === 'busan') {
      setZoomLevel(1.6);
      setPanOffset({ x: -180, y: -240 });
    } else if (reg === 'gyeongju') {
      setZoomLevel(1.6);
      setPanOffset({ x: -160, y: -160 });
    } else if (reg === 'jeju') {
      setZoomLevel(1.7);
      setPanOffset({ x: 120, y: -450 });
    } else {
      setZoomLevel(1);
      setPanOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div className="relative w-full bg-slate-900 text-slate-100 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl select-none">
      {/* Top Map Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 z-20 relative">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <Compass className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {currentLanguage === 'ko'
                  ? '대한민국 전체 관광 지도 & 지역 탐색기'
                  : currentLanguage === 'zh'
                  ? '韩国全境旅游地图与地区检索'
                  : currentLanguage === 'ja'
                  ? '韓国全土インタラクティブ観光マップ'
                  : currentLanguage === 'es'
                  ? 'Mapa Interactivo de Turismo de Corea'
                  : 'Interactive South Korea Tourism Map'}
              </h2>
              <span className="px-2 py-0.5 text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-full">
                {filteredAttractions.length} / {attractions.length} Places
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              {currentLanguage === 'ko'
                ? '지도의 지역 또는 관광지 마커를 클릭하여 상세 관광 및 공항 환승 정보를 확인하세요.'
                : currentLanguage === 'zh'
                ? '点击地图中的行政区或景点图钉，即可查看该区域详尽的旅游攻略与机场交通。'
                : currentLanguage === 'ja'
                ? '地域や観光地マーカーをクリックして、詳細な見どころと空港アクセス情報を確認できます。'
                : currentLanguage === 'es'
                ? 'Haz clic en las regiones o marcadores para ver atracciones y transporte desde el aeropuerto.'
                : 'Click any region or attraction marker to explore regional guides & airport transit routes.'}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Toggle Transit Lines */}
          <button
            type="button"
            id="toggle-transit-network-btn"
            onClick={() => setShowTransitNetwork(!showTransitNetwork)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all flex items-center gap-1.5 ${
              showTransitNetwork
                ? 'bg-blue-600/30 text-blue-300 border-blue-500/50 shadow-sm'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
            title="Toggle Airport & KTX high speed transit network"
          >
            <Train className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {currentLanguage === 'ko' ? '공항/KTX 노선망' : 'Airport & KTX Lines'}
            </span>
          </button>

          {/* Zoom controls */}
          <div className="flex items-center bg-slate-800/80 border border-slate-700/80 rounded-lg p-0.5">
            <button
              type="button"
              id="map-zoom-in-btn"
              onClick={() => handleZoom(0.25)}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-md transition"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              id="map-zoom-out-btn"
              onClick={() => handleZoom(-0.25)}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-md transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              id="map-reset-btn"
              onClick={handleReset}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-md transition"
              title="Reset Map View"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Region Fast Selector Pills */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-950/70 border-b border-slate-800/80 overflow-x-auto no-scrollbar z-20 relative">
        <span className="text-xs font-medium text-slate-400 flex items-center gap-1 shrink-0 mr-1">
          <Navigation className="w-3.5 h-3.5 text-blue-400" />
          {currentLanguage === 'ko' ? '지역 선택:' : 'Region:'}
        </span>
        {(['all', 'seoul', 'busan', 'gyeongju', 'jeju'] as Region[]).map((r) => {
          const isSelected = selectedRegion === r;
          const detail = regionDetails[r];
          return (
            <button
              key={r}
              id={`region-pill-${r}`}
              onClick={() => handleRegionClick(r)}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all shrink-0 flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 border border-blue-400 ring-2 ring-blue-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              <span>{detail.name[currentLanguage]}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-blue-800 text-white' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {regionCounts[r]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Map Container */}
      <div
        className="relative w-full h-[540px] sm:h-[620px] lg:h-[700px] overflow-hidden bg-radial from-slate-900 via-slate-950 to-[#0b0f19] cursor-grab active:cursor-grabbing"
        onMouseDown={(e) => {
          setIsDragging(true);
          setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
        }}
        onMouseMove={(e) => {
          if (!isDragging) return;
          setPanOffset({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y,
          });
        }}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />

        {/* SVG South Korea Vector Map */}
        <svg
          viewBox="0 0 900 1200"
          className="w-full h-full transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
            transformOrigin: 'center center',
          }}
        >
          <defs>
            {/* Soft Region Gradients */}
            <linearGradient id="seoulGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="busanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="gyeongjuGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="jejuGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a0f1d" />
              <stop offset="100%" stopColor="#030712" />
            </linearGradient>

            {/* Glowing filters */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="pinGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Sea surrounding boundaries */}
          <rect width="900" height="1200" fill="url(#seaGrad)" opacity="0.3" />

          {/* =========================================================
              KOREA GEOGRAPHIC PROVINCIAL SHAPES & LANDMASS (VECTOR PATHS)
              ========================================================= */}

          {/* South Korea Main Peninsula Landmass Background Base */}
          <path
            d="
              M 220 80
              C 280 70, 360 90, 430 110
              C 510 130, 580 180, 620 250
              C 650 310, 640 390, 670 470
              C 690 530, 750 590, 770 660
              C 790 730, 780 810, 730 870
              C 680 920, 600 950, 530 960
              C 450 970, 380 950, 310 930
              C 250 910, 200 870, 180 820
              C 160 760, 190 690, 190 630
              C 180 570, 140 520, 140 460
              C 140 400, 190 350, 200 290
              C 210 230, 170 170, 180 120
              Z
            "
            fill="url(#landGrad)"
            stroke="#334155"
            strokeWidth="2.5"
            className="filter drop-shadow-lg"
          />

          {/* Province: Gangwon-do (강원도) */}
          <path
            d="
              M 350 90
              C 440 100, 530 140, 610 220
              C 640 270, 630 360, 650 430
              C 590 420, 520 400, 460 380
              C 410 340, 380 270, 360 200
              Z
            "
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.2"
            strokeDasharray="4,3"
            opacity="0.75"
            className="transition-colors hover:fill-slate-800"
          />
          <text x="500" y="260" fill="#64748b" fontSize="15" fontWeight="600" textAnchor="middle" letterSpacing="2">
            강원특별자치도
          </text>
          <text x="500" y="280" fill="#475569" fontSize="11" textAnchor="middle">
            GANGWON
          </text>

          {/* Province: Gyeonggi-do & Incheon (경기도 & 인천) */}
          <path
            d="
              M 220 120
              C 280 110, 360 140, 360 210
              C 370 290, 390 360, 380 430
              C 320 450, 260 450, 210 420
              C 180 390, 170 320, 180 250
              C 190 180, 190 140, 220 120
              Z
            "
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.2"
            strokeDasharray="4,3"
            opacity="0.8"
          />
          <text x="230" y="240" fill="#64748b" fontSize="13" fontWeight="600" textAnchor="middle">
            경기도 / 인천
          </text>

          {/* Province: Chungcheong-do (충청북도 & 충청남도 / 대전 / 세종) */}
          <path
            d="
              M 210 420
              C 280 440, 380 430, 460 390
              C 510 430, 530 500, 520 560
              C 460 600, 390 610, 320 620
              C 250 610, 200 580, 170 520
              C 160 470, 180 440, 210 420
              Z
            "
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.2"
            strokeDasharray="4,3"
            opacity="0.75"
          />
          <text x="340" y="520" fill="#64748b" fontSize="14" fontWeight="600" textAnchor="middle">
            충청도 (대전/세종)
          </text>

          {/* Province: Jeolla-do (전라북도 & 전라남도 / 광주) */}
          <path
            d="
              M 170 540
              C 250 590, 330 620, 380 620
              C 400 690, 410 770, 390 840
              C 330 890, 270 910, 210 880
              C 170 840, 160 760, 170 680
              C 160 620, 150 570, 170 540
              Z
            "
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.2"
            strokeDasharray="4,3"
            opacity="0.75"
          />
          <text x="270" y="740" fill="#64748b" fontSize="14" fontWeight="600" textAnchor="middle">
            전라도 (광주/전주)
          </text>

          {/* =========================================================
              PRIMARY INTERACTIVE TOURISM REGIONS (HIGHLIGHTED / CLICKABLE)
              ========================================================= */}

          {/* 1. SEOUL METROPOLITAN REGION (서울) */}
          <g
            id="map-region-seoul-zone"
            onClick={() => handleRegionClick('seoul')}
            onMouseEnter={() => setHoveredRegion('seoul')}
            onMouseLeave={() => setHoveredRegion(null)}
            className="cursor-pointer transition-all duration-300"
          >
            <circle
              cx="290"
              cy="255"
              r="68"
              fill="url(#seoulGrad)"
              stroke={selectedRegion === 'seoul' || hoveredRegion === 'seoul' ? '#ef4444' : '#f87171'}
              strokeWidth={selectedRegion === 'seoul' ? '3.5' : '2'}
              strokeDasharray={selectedRegion === 'seoul' ? 'none' : '4,2'}
              className="transition-all duration-300"
              filter={selectedRegion === 'seoul' || hoveredRegion === 'seoul' ? 'url(#glow)' : undefined}
            />
            {/* Seoul Marker Center Badge */}
            <circle cx="290" cy="255" r="16" fill="#ef4444" opacity="0.9" />
            <circle cx="290" cy="255" r="6" fill="#ffffff" />
            <text x="290" y="295" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle" filter="url(#glow)">
              서울 (Seoul)
            </text>
            <rect x="235" y="304" width="110" height="20" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
            <text x="290" y="318" fill="#fca5a5" fontSize="11" fontWeight="600" textAnchor="middle">
              12 Sights · AREX Hub
            </text>
          </g>

          {/* 2. GYEONGJU HISTORIC REGION (경주 / 경북) */}
          <g
            id="map-region-gyeongju-zone"
            onClick={() => handleRegionClick('gyeongju')}
            onMouseEnter={() => setHoveredRegion('gyeongju')}
            onMouseLeave={() => setHoveredRegion(null)}
            className="cursor-pointer transition-all duration-300"
          >
            <circle
              cx="640"
              cy="650"
              r="64"
              fill="url(#gyeongjuGrad)"
              stroke={selectedRegion === 'gyeongju' || hoveredRegion === 'gyeongju' ? '#10b981' : '#34d399'}
              strokeWidth={selectedRegion === 'gyeongju' ? '3.5' : '2'}
              strokeDasharray={selectedRegion === 'gyeongju' ? 'none' : '4,2'}
              filter={selectedRegion === 'gyeongju' || hoveredRegion === 'gyeongju' ? 'url(#glow)' : undefined}
            />
            <circle cx="640" cy="650" r="15" fill="#10b981" opacity="0.9" />
            <circle cx="640" cy="650" r="5" fill="#ffffff" />
            <text x="640" y="688" fill="#ffffff" fontSize="15" fontWeight="bold" textAnchor="middle">
              경주 (Gyeongju)
            </text>
            <rect x="585" y="696" width="110" height="20" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
            <text x="640" y="710" fill="#6ee7b7" fontSize="11" fontWeight="600" textAnchor="middle">
              9 UNESCO Sights
            </text>
          </g>

          {/* 3. BUSAN MARITIME METROPOLIS (부산 / 경남) */}
          <g
            id="map-region-busan-zone"
            onClick={() => handleRegionClick('busan')}
            onMouseEnter={() => setHoveredRegion('busan')}
            onMouseLeave={() => setHoveredRegion(null)}
            className="cursor-pointer transition-all duration-300"
          >
            <circle
              cx="670"
              cy="810"
              r="68"
              fill="url(#busanGrad)"
              stroke={selectedRegion === 'busan' || hoveredRegion === 'busan' ? '#06b6d4' : '#38bdf8'}
              strokeWidth={selectedRegion === 'busan' ? '3.5' : '2'}
              strokeDasharray={selectedRegion === 'busan' ? 'none' : '4,2'}
              filter={selectedRegion === 'busan' || hoveredRegion === 'busan' ? 'url(#glow)' : undefined}
            />
            <circle cx="670" cy="810" r="16" fill="#06b6d4" opacity="0.9" />
            <circle cx="670" cy="810" r="6" fill="#ffffff" />
            <text x="670" y="850" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">
              부산 (Busan)
            </text>
            <rect x="615" y="858" width="110" height="20" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="1" />
            <text x="670" y="872" fill="#7dd3fc" fontSize="11" fontWeight="600" textAnchor="middle">
              7 Coastal Sights
            </text>
          </g>

          {/* 4. JEJU VOLCANIC ISLAND (제주특별자치도) */}
          <g
            id="map-region-jeju-zone"
            onClick={() => handleRegionClick('jeju')}
            onMouseEnter={() => setHoveredRegion('jeju')}
            onMouseLeave={() => setHoveredRegion(null)}
            className="cursor-pointer transition-all duration-300"
          >
            {/* Jeju Island Vector Shape */}
            <path
              d="
                M 260 1060
                C 310 1040, 390 1045, 450 1065
                C 490 1080, 520 1105, 490 1125
                C 440 1145, 370 1145, 300 1135
                C 240 1125, 220 1085, 260 1060
                Z
              "
              fill="url(#jejuGrad)"
              stroke={selectedRegion === 'jeju' || hoveredRegion === 'jeju' ? '#10b981' : '#059669'}
              strokeWidth={selectedRegion === 'jeju' ? '3.5' : '2'}
              filter={selectedRegion === 'jeju' || hoveredRegion === 'jeju' ? 'url(#glow)' : undefined}
            />
            {/* Hallasan Peak Indicator in Center of Jeju */}
            <polygon points="370,1085 363,1098 377,1098" fill="#f59e0b" />
            <text x="370" y="1120" fill="#ffffff" fontSize="15" fontWeight="bold" textAnchor="middle">
              제주도 (Jeju Island)
            </text>
            <rect x="315" y="1128" width="110" height="20" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
            <text x="370" y="1142" fill="#a7f3d0" fontSize="11" fontWeight="600" textAnchor="middle">
              11 Island Sights
            </text>
          </g>

          {/* East Sea Islands: Ulleungdo & Dokdo */}
          <g opacity="0.85">
            <circle cx="810" cy="380" r="14" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            <text x="810" y="405" fill="#94a3b8" fontSize="11" textAnchor="middle">
              울릉도
            </text>

            <circle cx="865" cy="405" r="8" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            <text x="865" y="425" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
              독도
            </text>
          </g>

          {/* =========================================================
              AIRPORTS & TRANSIT CORRIDORS / HIGH SPEED RAIL ARTERIES
              ========================================================= */}
          {showTransitNetwork && (
            <g className="transition-opacity duration-300">
              {/* AREX Airport Express Line (ICN -> GMP -> Seoul Station) */}
              <path
                d={`M ${icnPos.x} ${icnPos.y} Q 250 250 ${gmpPos.x} ${gmpPos.y} T ${seoulPos.x} ${seoulPos.y}`}
                fill="none"
                stroke="#0090D2"
                strokeWidth="4"
                strokeDasharray="6,4"
                className="animate-pulse"
              />

              {/* Gyeongbu KTX Line (Seoul -> Daejeon -> Dongdaegu -> Gyeongju -> Busan) */}
              <path
                d={`M ${seoulPos.x} ${seoulPos.y} Q 420 480 430 520 T ${gyeongjuPos.x} ${gyeongjuPos.y} T ${busanPos.x} ${busanPos.y}`}
                fill="none"
                stroke="#0284c7"
                strokeWidth="3.5"
                strokeDasharray="8,4"
                opacity="0.8"
              />

              {/* Air Corridor (Gimpo GMP / Incheon ICN -> Jeju CJU) */}
              <path
                d={`M ${gmpPos.x} ${gmpPos.y} Q 190 700 ${jejuPos.x} ${jejuPos.y}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="5,6"
                opacity="0.7"
              />

              {/* Incheon International Airport (ICN) Badge */}
              <g transform={`translate(${icnPos.x - 24}, ${icnPos.y - 30})`}>
                <rect width="64" height="24" rx="6" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="32" y="16" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  ✈ ICN 인천
                </text>
              </g>

              {/* Gimpo International Airport (GMP) Badge */}
              <g transform={`translate(${gmpPos.x + 8}, ${gmpPos.y - 12})`}>
                <rect width="64" height="22" rx="6" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.2" />
                <text x="32" y="15" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  ✈ GMP 김포
                </text>
              </g>
            </g>
          )}

          {/* =========================================================
              ATTRACTIONS PLOTTED DIRECTLY ON MAP
              ========================================================= */}
          {filteredAttractions.map((attraction) => {
            const pos = projectCoordinates(attraction.coordinates.lat, attraction.coordinates.lng);
            const isSelected = selectedAttractionId === attraction.id;
            const isHovered = hoveredAttraction?.id === attraction.id;

            return (
              <g
                key={attraction.id}
                id={`map-pin-${attraction.id}`}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectAttraction(attraction);
                }}
                onMouseEnter={() => setHoveredAttraction(attraction)}
                onMouseLeave={() => setHoveredAttraction(null)}
                className="cursor-pointer transition-transform duration-200"
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px) ${isSelected || isHovered ? 'scale(1.35)' : 'scale(1)'}`,
                  transformOrigin: '0px 0px',
                }}
              >
                {/* Ping animation ripple for selected or active */}
                {isSelected && (
                  <circle r="22" fill="#ef4444" opacity="0.3" className="animate-ping" />
                )}

                {/* Marker Outer Circle */}
                <circle
                  r={isSelected ? 14 : 10}
                  fill={
                    attraction.region === 'seoul'
                      ? '#ef4444'
                      : attraction.region === 'busan'
                      ? '#06b6d4'
                      : attraction.region === 'gyeongju'
                      ? '#10b981'
                      : '#10b981'
                  }
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2.5 : 1.5}
                  filter="url(#pinGlow)"
                />

                {/* Center Core dot */}
                <circle r={isSelected ? 5 : 3.5} fill="#ffffff" />

                {/* Attraction Name Tag (on hover or if selected) */}
                {(isHovered || isSelected) && (
                  <g transform="translate(0, -22)" className="pointer-events-none">
                    <rect
                      x="-70"
                      y="-22"
                      width="140"
                      height="24"
                      rx="6"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="-7"
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {attraction.name[currentLanguage] || attraction.name.en}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Map Legend Overlay */}
        <div className="absolute bottom-4 left-4 p-3 bg-slate-900/90 backdrop-blur-md rounded-xl border border-slate-800 shadow-xl max-w-xs z-10 text-xs space-y-2 pointer-events-auto">
          <div className="flex items-center justify-between text-slate-300 font-semibold border-b border-slate-800 pb-1.5">
            <span className="flex items-center gap-1.5 text-blue-400">
              <Layers className="w-3.5 h-3.5" />
              {currentLanguage === 'ko' ? '지도 범례 & 권역' : 'Map Legend & Zones'}
            </span>
            <span className="text-[10px] text-slate-400">South Korea</span>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] text-slate-300">
            <div
              className="flex items-center gap-1.5 cursor-pointer hover:text-red-400 transition"
              onClick={() => handleRegionClick('seoul')}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
              <span>{currentLanguage === 'ko' ? '서울 (12곳)' : 'Seoul (12)'}</span>
            </div>
            <div
              className="flex items-center gap-1.5 cursor-pointer hover:text-cyan-400 transition"
              onClick={() => handleRegionClick('busan')}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0" />
              <span>{currentLanguage === 'ko' ? '부산 (7곳)' : 'Busan (7)'}</span>
            </div>
            <div
              className="flex items-center gap-1.5 cursor-pointer hover:text-emerald-400 transition"
              onClick={() => handleRegionClick('gyeongju')}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
              <span>{currentLanguage === 'ko' ? '경주 (9곳)' : 'Gyeongju (9)'}</span>
            </div>
            <div
              className="flex items-center gap-1.5 cursor-pointer hover:text-green-400 transition"
              onClick={() => handleRegionClick('jeju')}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{currentLanguage === 'ko' ? '제주도 (11곳)' : 'Jeju (11)'}</span>
            </div>
          </div>
          <div className="pt-1 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-0.5 bg-blue-400 inline-block" /> AREX / KTX
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-0.5 bg-amber-400 border-dashed inline-block" /> Air Flight
            </span>
          </div>
        </div>

        {/* Floating Selected Region or Attraction Live Info Chip */}
        {(hoveredAttraction || hoveredRegion) && (
          <div className="absolute top-4 right-4 p-3 bg-slate-900/95 backdrop-blur-md rounded-xl border border-blue-500/40 shadow-2xl max-w-xs z-10 text-xs animate-in fade-in zoom-in-95 pointer-events-none">
            {hoveredAttraction ? (
              <div>
                <div className="flex items-center gap-1.5 text-blue-400 font-semibold mb-1">
                  {getCategoryIcon(hoveredAttraction.category)}
                  <span className="uppercase text-[10px] tracking-wider">
                    {hoveredAttraction.region} · {hoveredAttraction.category}
                  </span>
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  {hoveredAttraction.name[currentLanguage] || hoveredAttraction.name.en}
                </div>
                <div className="text-[11px] text-slate-300 line-clamp-2 mb-2">
                  {hoveredAttraction.tagline[currentLanguage] || hoveredAttraction.tagline.en}
                </div>
                <div className="flex items-center justify-between text-[10px] text-blue-300 font-medium pt-1 border-t border-slate-800">
                  <span>★ {hoveredAttraction.rating} ({hoveredAttraction.reviewCount.toLocaleString()})</span>
                  <span>{currentLanguage === 'ko' ? '클릭하여 상세 보기 →' : 'Click for details →'}</span>
                </div>
              </div>
            ) : hoveredRegion ? (
              <div>
                <div className="text-[10px] text-blue-400 font-semibold uppercase tracking-wider mb-0.5">
                  {currentLanguage === 'ko' ? '지역 안내' : 'Region Overview'}
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  {regionDetails[hoveredRegion].name[currentLanguage]}
                </div>
                <div className="text-[11px] text-slate-300 line-clamp-2">
                  {regionDetails[hoveredRegion].tagline[currentLanguage]}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Category Filter Pills on Bottom */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-950 border-t border-slate-800 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-400 text-xs font-medium mr-1">
            {currentLanguage === 'ko' ? '카테고리 필터:' : 'Category:'}
          </span>
          {(
            [
              { id: 'all', label: { en: 'All', ko: '전체', zh: '全部', ja: 'すべて', es: 'Todo' } },
              { id: 'history', label: { en: 'Heritage', ko: '역사/고궁', zh: '历史古迹', ja: '歴史・王宮', es: 'Historia' } },
              { id: 'nature', label: { en: 'Nature', ko: '자연/해변', zh: '自然风光', ja: '自然・海', es: 'Naturaleza' } },
              { id: 'urban', label: { en: 'Urban', ko: '도시/랜드마크', zh: '都市地标', ja: 'ランドマーク', es: 'Urbano' } },
              { id: 'food', label: { en: 'Food', ko: '미식/시장', zh: '美食市场', ja: 'グルメ・市場', es: 'Comida' } },
              { id: 'shopping', label: { en: 'Shopping', ko: '쇼핑/거리', zh: '购物街区', ja: 'ショッピング', es: 'Compras' } },
              { id: 'culture', label: { en: 'Culture', ko: '문화/한옥', zh: '文化艺术', ja: '文化・伝統', es: 'Cultura' } },
            ] as { id: Category; label: Record<Language, string> }[]
          ).map((cat) => {
            const isCatSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition flex items-center gap-1 ${
                  isCatSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {getCategoryIcon(cat.id, 'w-3 h-3')}
                <span>{cat.label[currentLanguage] || cat.label.en}</span>
              </button>
            );
          })}
        </div>

        <div className="text-[11px] text-slate-400 flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-blue-400" />
          <span>
            {currentLanguage === 'ko'
              ? '지도를 드래그하여 이동하거나 줌 버튼으로 확대/축소할 수 있습니다.'
              : 'Drag map to pan or use zoom buttons to inspect regions.'}
          </span>
        </div>
      </div>
    </div>
  );
};
