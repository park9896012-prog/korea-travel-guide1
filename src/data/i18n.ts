import { Language } from '../types';

export interface TranslationDictionary {
  siteTitle: string;
  siteSubtitle: string;
  heroHeadline: string;
  heroSubheadline: string;
  searchPlaceholder: string;
  filterAll: string;
  filterSeoul: string;
  filterBusan: string;
  filterGyeongju: string;
  filterJeju: string;
  regionDescSeoul: string;
  regionDescBusan: string;
  regionDescGyeongju: string;
  regionDescJeju: string;
  categoryAll: string;
  categoryHistory: string;
  categoryShopping: string;
  categoryNature: string;
  categoryUrban: string;
  categoryFood: string;
  categoryCulture: string;
  
  // Transit widget
  quickFinderTitle: string;
  quickFinderSubtitle: string;
  departureAirport: string;
  destinationSelect: string;
  findRouteBtn: string;
  icnAirport: string;
  gmpAirport: string;
  durationLabel: string;
  fareLabel: string;
  transfersLabel: string;
  noTransfers: string;
  transferTimes: string;
  
  // Card & Modal
  viewTransitBtn: string;
  viewDetails: string;
  icnTab: string;
  gmpTab: string;
  overviewTab: string;
  transitTab: string;
  limousineTab: string;
  tipsTab: string;
  routeTimeline: string;
  openInGoogleMaps: string;
  openInKakaoMap: string;
  openInNaverMap: string;
  recommendedRoute: string;
  limousineBusRoute: string;
  admissionFee: string;
  operatingHours: string;
  addressLabel: string;
  highlightsLabel: string;
  travelTipsLabel: string;
  bookmarkAdd: string;
  bookmarkRemove: string;
  savedAttractions: string;
  noSavedAttractions: string;
  
  // Transit Rules Section
  transitRulesTitle: string;
  transitRulesSubtitle: string;
  cardsComparisonTitle: string;
  cardsComparisonSubtitle: string;
  etiquetteTitle: string;
  appsTitle: string;
  appsSubtitle: string;
  
  // Contact & Footer
  contactUs: string;
  contactSubtitle: string;
  contactEmailLabel: string;
  sendEmailBtn: string;
  copyEmailBtn: string;
  copiedNotice: string;
  emergencyTitle: string;
  emergency1330: string;
  emergency112: string;
  emergency119: string;
  copyright: string;
  allRightsReserved: string;
  
  // AREX specific
  arexExpress: string;
  arexAllStop: string;
  subwayMetro: string;
  limousineBus: string;
  walkStep: string;
  ktxTrain: string;
  flightTransit: string;
  
  // Stats
  verifiedRoutesCount: string;
  verifiedRoutesLabel: string;
  languagesCount: string;
  languagesLabel: string;
  airportsCoveredCount: string;
  airportsCoveredLabel: string;
  regionsCount: string;
  regionsLabel: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    siteTitle: 'Korea Travel Guide: Top Attractions & Airport Transit Rules',
    siteSubtitle: 'Your essential companion for exploring South Korea with verified transit pathways directly from Incheon (ICN) & Gimpo (GMP) airports.',
    heroHeadline: 'Discover Korea with Effortless Airport Transit',
    heroSubheadline: 'Curated attractions across Seoul, Busan, Gyeongju, and Jeju. Step-by-step subway, AREX, KTX, and limousine routes designed for international travelers.',
    searchPlaceholder: 'Search attractions, palaces, towers, beaches, subway lines...',
    filterAll: 'All Regions (39)',
    filterSeoul: 'Seoul (12)',
    filterBusan: 'Busan (7)',
    filterGyeongju: 'Gyeongju (9)',
    filterJeju: 'Jeju Island (11)',
    regionDescSeoul: 'Seoul is an enchanting metropolis where centuries of rich royal heritage harmoniously meet futuristic innovation.',
    regionDescBusan: 'South Korea’s vibrant second-largest city and dynamic maritime hub blessed with scenic beaches and coastal cliffs.',
    regionDescGyeongju: 'Known as "the museum without walls," an ancient capital preserving extraordinary UNESCO World Heritage treasures.',
    regionDescJeju: 'South Korea’s premier subtropical island retreat renowned for volcanic wonders, emerald waters, and pristine nature.',
    categoryAll: 'All Categories',
    categoryHistory: 'Heritage & Palaces',
    categoryShopping: 'Shopping & Fashion',
    categoryNature: 'Nature & Scenery',
    categoryUrban: 'Landmarks & Modern',
    categoryFood: 'Street Food & Markets',
    categoryCulture: 'Culture & Villages',
    
    quickFinderTitle: 'Airport-to-Attraction Transit Navigator',
    quickFinderSubtitle: 'Select your arrival airport and target destination for instantaneous transit directions, fares, and travel times.',
    departureAirport: 'Arrival Airport',
    destinationSelect: 'Select Destination',
    findRouteBtn: 'Show Transit Pathway',
    icnAirport: 'Incheon Int\'l Airport (ICN)',
    gmpAirport: 'Gimpo Int\'l Airport (GMP)',
    durationLabel: 'Est. Duration',
    fareLabel: 'Estimated Fare',
    transfersLabel: 'Transfers',
    noTransfers: 'Direct (0 transfers)',
    transferTimes: 'transfers',
    
    viewTransitBtn: 'Airport Transit Route',
    viewDetails: 'View Details',
    icnTab: 'From Incheon Airport (ICN)',
    gmpTab: 'From Gimpo Airport (GMP)',
    overviewTab: 'Overview & Highlights',
    transitTab: 'Public Transit Steps',
    limousineTab: 'Limousine Bus / Direct',
    tipsTab: 'Local Tips & Advice',
    routeTimeline: 'Step-by-Step Route Timeline',
    openInGoogleMaps: 'Google Maps Route',
    openInKakaoMap: 'KakaoMap (Recommended in Korea)',
    openInNaverMap: 'Naver Map',
    recommendedRoute: 'Recommended Public Transit Pathway',
    limousineBusRoute: 'Direct Airport Limousine Bus Route',
    admissionFee: 'Admission Fee',
    operatingHours: 'Operating Hours',
    addressLabel: 'Address',
    highlightsLabel: 'Must-See Highlights',
    travelTipsLabel: 'Helpful Tips for Travelers',
    bookmarkAdd: 'Save to Itinerary',
    bookmarkRemove: 'Remove from Saved',
    savedAttractions: 'Saved Attractions',
    noSavedAttractions: 'You haven\'t saved any attractions yet. Click the bookmark icon on any attraction to build your itinerary!',
    
    transitRulesTitle: 'Essential Airport Transit Rules & Guidelines',
    transitRulesSubtitle: 'Everything international visitors need to know about Korean trains, subways, buses, luggage rules, and transit passes.',
    cardsComparisonTitle: 'Transportation Cards: Which One Should You Buy?',
    cardsComparisonSubtitle: 'Choose the right pass for your journey — T-Money, WOWPASS, or the Seoul Climate Card.',
    etiquetteTitle: 'Subway & Bus Etiquette in Korea',
    appsTitle: 'Recommended Navigation Apps for Korea',
    appsSubtitle: 'Google Maps has limited walking navigation in Korea due to local spatial laws. We strongly recommend downloading KakaoMap or Naver Map.',
    
    contactUs: 'Contact & Support',
    contactSubtitle: 'Have questions about airport routes or need travel advice? Reach out to our guide curator.',
    contactEmailLabel: 'Contact Email',
    sendEmailBtn: 'Send Inquiries via Email',
    copyEmailBtn: 'Copy Email Address',
    copiedNotice: 'Email address copied to clipboard!',
    emergencyTitle: '24/7 Emergency & Tourist Assistance',
    emergency1330: '1330 Korea Travel Helpline (English, Chinese, Japanese available 24/7)',
    emergency112: '112 Police Emergency',
    emergency119: '119 Fire & Medical Emergency',
    copyright: '© 2026 Korea Travel Guide. All rights reserved.',
    allRightsReserved: 'Dedicated to helping global travelers navigate South Korea smoothly.',
    
    arexExpress: 'AREX Express Train',
    arexAllStop: 'AREX All-Stop Train',
    subwayMetro: 'Seoul Metro Subway',
    limousineBus: 'Airport Limousine Bus',
    walkStep: 'Short Walk',
    ktxTrain: 'KTX Bullet Train',
    flightTransit: 'Domestic Flight / Air',
    
    verifiedRoutesCount: '39 Top Sights',
    verifiedRoutesLabel: 'Across 4 Major Destinations',
    languagesCount: '5 Languages',
    languagesLabel: 'English, 中文, 日本語, Español, 한국어',
    airportsCoveredCount: 'ICN & GMP',
    airportsCoveredLabel: 'Full Airport Hub Coverage',
    regionsCount: '4 Regions',
    regionsLabel: 'Seoul, Busan, Gyeongju, Jeju',
  },
  zh: {
    siteTitle: '韩国旅游指南：顶级景点与机场交通规则',
    siteSubtitle: '外国游客的韩国自由行必备指南，提供从仁川机场 (ICN) 与金浦机场 (GMP) 出发的精确公共交通换乘方案。',
    heroHeadline: '轻松畅游韩国 · 机场直达交通全攻略',
    heroSubheadline: '精选首尔、釜山、庆州、济州岛热门打卡胜地。提供详细的机场铁道 (AREX)、KTX高铁、地铁换乘与机场大巴线路指导。',
    searchPlaceholder: '搜索景点、古宫、首尔塔、海滩、地铁线路...',
    filterAll: '全部地区 (39)',
    filterSeoul: '首尔 (12)',
    filterBusan: '釜山 (7)',
    filterGyeongju: '庆州 (9)',
    filterJeju: '济州岛 (11)',
    regionDescSeoul: '首尔是传统与现代完美交融的魅力之都，历史古宫与前沿潮流交相辉映。',
    regionDescBusan: '韩国第二大都市与充满活力的海港之城，坐拥迷人海滩与壮丽海岸景观。',
    regionDescGyeongju: '整座城市被誉为“没有屋顶的博物馆”，保存着千年新罗古都璀璨的历史遗产。',
    regionDescJeju: '可以尽情领略异域风情与绝美自然风光的韩国首选度假海岛。',
    categoryAll: '全部分类',
    categoryHistory: '历史古迹与宫殿',
    categoryShopping: '购物与时尚街区',
    categoryNature: '自然风光与海岸',
    categoryUrban: '都市地标与现代建筑',
    categoryFood: '特色美食与传统市场',
    categoryCulture: '艺术文化与民俗村',
    
    quickFinderTitle: '机场至景点交通速查器',
    quickFinderSubtitle: '选择出发机场与目的地下拉菜单，立即获取最佳换乘路线、所需时间与参考车费。',
    departureAirport: '出发机场',
    destinationSelect: '选择目的地',
    findRouteBtn: '查询交通路线',
    icnAirport: '仁川国际机场 (ICN)',
    gmpAirport: '金浦国际机场 (GMP)',
    durationLabel: '预计耗时',
    fareLabel: '参考交通费',
    transfersLabel: '换乘次数',
    noTransfers: '直达 (0次换乘)',
    transferTimes: '次换乘',
    
    viewTransitBtn: '查看机场交通路线',
    viewDetails: '查看详情',
    icnTab: '仁川机场出发 (ICN)',
    gmpTab: '金浦机场出发 (GMP)',
    overviewTab: '景点概览与亮点',
    transitTab: '公共交通详细步骤',
    limousineTab: '机场大巴/直通方案',
    tipsTab: '游玩实用贴士',
    routeTimeline: '详细换乘时间线',
    openInGoogleMaps: '在谷歌地图 (Google Maps) 中打开',
    openInKakaoMap: '在 KakaoMap 中打开 (韩国推荐)',
    openInNaverMap: '在 Naver Map 中打开',
    recommendedRoute: '推荐公共交通乘车方案',
    limousineBusRoute: '机场直达高级大巴方案',
    admissionFee: '门票费用',
    operatingHours: '开放时间',
    addressLabel: '详细地址',
    highlightsLabel: '核心必看亮点',
    travelTipsLabel: '游客实用贴士',
    bookmarkAdd: '收藏到行程',
    bookmarkRemove: '从收藏中移除',
    savedAttractions: '已收藏景点清单',
    noSavedAttractions: '您尚未收藏任何景点。点击景点卡片上的书签图标即可保存！',
    
    transitRulesTitle: '韩国机场交通核心规则与乘车指南',
    transitRulesSubtitle: '国际游客必备：机场快线、地铁、公交、行李规定及交通卡全解析。',
    cardsComparisonTitle: '交通卡选购指南：哪款最适合您？',
    cardsComparisonSubtitle: 'T-Money卡、WOWPASS卡与首尔气候同行卡全面对比。',
    etiquetteTitle: '韩国地铁与公交车乘车礼仪',
    appsTitle: '韩国旅行推荐导航应用',
    appsSubtitle: '由于韩国地图数据保护法规，Google Maps在韩国步行导航受限，强烈建议下载 KakaoMap 或 Naver Map。',
    
    contactUs: '联系与支持',
    contactSubtitle: '如有任何关于路线或韩国旅游的问题，欢迎随时通过邮件联系我们。',
    contactEmailLabel: '联系邮箱',
    sendEmailBtn: '发送邮件咨询',
    copyEmailBtn: '复制邮箱地址',
    copiedNotice: '邮箱地址已复制到剪贴板！',
    emergencyTitle: '24小时紧急求助与旅游咨询',
    emergency1330: '1330 韩国旅游热线 (支持中文/英文/日文 24小时免费咨询)',
    emergency112: '112 报警电话',
    emergency119: '119 火警与急救',
    copyright: '© 2026 韩国旅游指南 (Korea Travel Guide). 保留所有权利。',
    allRightsReserved: '致力于为全球游客提供最流畅的韩国自由行交通体验。',
    
    arexExpress: '机场快线直通车 (AREX Express)',
    arexAllStop: '机场快线普通车 (AREX All-Stop)',
    subwayMetro: '首尔首都圈地铁',
    limousineBus: '机场高级大巴 (Limousine)',
    walkStep: '步行到达',
    ktxTrain: 'KTX 高铁',
    flightTransit: '国内航班飞机',
    
    verifiedRoutesCount: '39 处必去景点',
    verifiedRoutesLabel: '覆盖四大核心热门目的地',
    languagesCount: '5 种语言',
    languagesLabel: 'English, 中文, 日本語, Español, 한국어',
    airportsCoveredCount: 'ICN & GMP',
    airportsCoveredLabel: '覆盖仁川与金浦两大核心口岸',
    regionsCount: '4 大地区',
    regionsLabel: '首尔、釜山、庆州、济州岛',
  },
  ja: {
    siteTitle: '韓国旅行ガイド：人気観光スポット＆空港アクセス規則',
    siteSubtitle: '仁川国際空港（ICN）および金浦国際空港（GMP）からの公共交通機関アクセス方法をわかりやすく案内する外国人向け韓国旅行サイト。',
    heroHeadline: '空港からのアクセスも安心！韓国旅行パーフェクトガイド',
    heroSubheadline: 'ソウル、釜山、慶州、済州島の人気観光スポットを網羅。空港鉄道（AREX）、KTX、地下鉄、リムジンバスの乗り換え方法を完全解説。',
    searchPlaceholder: '観光地、宮殿、Nソウルタワー、ビーチ、地下鉄路線を検索...',
    filterAll: '全地域 (39)',
    filterSeoul: 'ソウル (12)',
    filterBusan: '釜山 (7)',
    filterGyeongju: '慶州 (9)',
    filterJeju: '済州島 (11)',
    regionDescSeoul: 'ソウルは伝統と現代が調和をなす魅力的な大都市です。',
    regionDescBusan: '韓国第二の都市であり、美しい海に囲まれた活気ある港町です。',
    regionDescGyeongju: '街全体が屋根のない博物館と呼ばれるほど歴史的価値の高い古都です。',
    regionDescJeju: '異国情緒あふれる大自然の絶景を満喫できる最高の保養地です。',
    categoryAll: '全カテゴリー',
    categoryHistory: '歴史・王宮',
    categoryShopping: 'ショッピング・コスメ',
    categoryNature: '自然・オーシャンビュー',
    categoryUrban: 'ランドマーク・現代建築',
    categoryFood: '屋台・伝統市場',
    categoryCulture: '文化・アート・伝統村',
    
    quickFinderTitle: '空港〜観光地アクセス経路検索',
    quickFinderSubtitle: '到着空港と目的地を選択するだけで、所要時間・料金・乗り換え手順を瞬時に表示します。',
    departureAirport: '出発空港',
    destinationSelect: '目的地を選択',
    findRouteBtn: 'アクセス経路を表示',
    icnAirport: '仁川国際空港 (ICN)',
    gmpAirport: '金浦国際空港 (GMP)',
    durationLabel: '所要時間目安',
    fareLabel: '予想運賃',
    transfersLabel: '乗り換え回数',
    noTransfers: '直通 (乗り換えなし)',
    transferTimes: '回乗り換え',
    
    viewTransitBtn: '空港アクセス経路を確認',
    viewDetails: '詳細を見る',
    icnTab: '仁川空港発 (ICN)',
    gmpTab: '金浦空港発 (GMP)',
    overviewTab: '概要・見どころ',
    transitTab: '公共交通の乗り換え詳細',
    limousineTab: '空港リムジンバス情報',
    tipsTab: 'お役立ち旅行ヒント',
    routeTimeline: 'ステップ別乗り換えタイムライン',
    openInGoogleMaps: 'Google Mapsでルートを開く',
    openInKakaoMap: 'KakaoMapで開く（韓国現地おすすめ）',
    openInNaverMap: 'Naver Mapで開く',
    recommendedRoute: '推奨公共交通ルート（AREX・地下鉄）',
    limousineBusRoute: '直通リムジンバス利用ルート',
    admissionFee: '入場料・料金',
    operatingHours: '営業時間',
    addressLabel: '住所',
    highlightsLabel: '必見ハイライト',
    travelTipsLabel: '旅行者のためのアドバイス',
    bookmarkAdd: '旅程に保存',
    bookmarkRemove: '保存を解除',
    savedAttractions: '保存した観光地リスト',
    noSavedAttractions: 'まだ保存された観光地はありません。気になるスポットのブックマークアイコンを押して保存しましょう！',
    
    transitRulesTitle: '韓国の空港交通ルール＆必須ガイドライン',
    transitRulesSubtitle: '空港鉄道・地下鉄・バスの乗車マナー、手荷物規定、交通カードの比較解説。',
    cardsComparisonTitle: '交通系カード比較：どれを買うべき？',
    cardsComparisonSubtitle: 'T-money、WOWPASS、気候同行カード（Climate Card）の違いとおすすめ。',
    etiquetteTitle: '韓国の地下鉄・バス利用マナー',
    appsTitle: '韓国旅行に必須のおすすめ地図アプリ',
    appsSubtitle: '韓国の地図データ規制によりGoogle Mapsの徒歩ルート案内は限定的です。KakaoMapまたはNaver Mapの利用を強く推奨します。',
    
    contactUs: 'お問い合わせ・サポート',
    contactSubtitle: '交通経路や旅行に関するご質問は、いつでもメールでお問い合わせください。',
    contactEmailLabel: 'お問い合わせメール',
    sendEmailBtn: 'メールでお問い合わせ',
    copyEmailBtn: 'メールアドレスをコピー',
    copiedNotice: 'メールアドレスをクリップボードにコピーしました！',
    emergencyTitle: '24時間年中無休・観光案内＆緊急連絡先',
    emergency1330: '1330 韓国観光案内ホットライン (日本語対応・24時間年中無休)',
    emergency112: '112 警察（緊急）',
    emergency119: '119 消防・救急',
    copyright: '© 2026 韓国旅行ガイド (Korea Travel Guide). All rights reserved.',
    allRightsReserved: '世界中からの旅行者が安心・快適に韓国を旅できるようサポートします。',
    
    arexExpress: '空港鉄道 直通列車 (AREX Express)',
    arexAllStop: '空港鉄道 一般列車 (AREX All-Stop)',
    subwayMetro: 'ソウル首都圏地下鉄',
    limousineBus: '空港リムジンバス',
    walkStep: '徒歩移動',
    ktxTrain: 'KTX高速鉄道',
    flightTransit: '国内線航空便',
    
    verifiedRoutesCount: '厳選39名所',
    verifiedRoutesLabel: '韓国4大人気都市・エリア',
    languagesCount: '5言語対応',
    languagesLabel: 'English, 中文, 日本語, Español, 한국어',
    airportsCoveredCount: 'ICN & GMP',
    airportsCoveredLabel: '仁川・金浦の両主要空港を網羅',
    regionsCount: '4地域',
    regionsLabel: 'ソウル・釜山・慶州・済州島',
  },
  es: {
    siteTitle: 'Guía de Viajes de Corea: Principales Atracciones y Tránsito Aeroportuario',
    siteSubtitle: 'Tu guía indispensable para explorar Corea del Sur con rutas detalladas en transporte público desde los aeropuertos de Incheon (ICN) y Gimpo (GMP).',
    heroHeadline: 'Descubre Corea con Rutas Fáciles desde el Aeropuerto',
    heroSubheadline: 'Atracciones imperdibles en Seúl, Busán, Gyeongju y la Isla de Jeju. Rutas paso a paso en metro, tren AREX, KTX y autobuses limusina.',
    searchPlaceholder: 'Buscar atracciones, palacios, torres, playas, líneas de metro...',
    filterAll: 'Todas las Regiones (39)',
    filterSeoul: 'Seúl (12)',
    filterBusan: 'Busán (7)',
    filterGyeongju: 'Gyeongju (9)',
    filterJeju: 'Isla de Jeju (11)',
    regionDescSeoul: 'Seúl es una metrópoli fascinante donde la rica herencia real convive en perfecta armonía con la vanguardia moderna.',
    regionDescBusan: 'La segunda ciudad más grande de Corea, un animado puerto rodeado de hermosas playas y vistas oceánicas.',
    regionDescGyeongju: 'Conocida como el "museo sin muros", una antigua capital imperial llena de tesoros históricos de la UNESCO.',
    regionDescJeju: 'El mejor destino de vacaciones de Corea, famoso por su exótica naturaleza volcánica y aguas turquesas.',
    categoryAll: 'Todas las Categorías',
    categoryHistory: 'Patrimonio y Palacios',
    categoryShopping: 'Compras y Moda',
    categoryNature: 'Naturaleza y Paisajes',
    categoryUrban: 'Iconos y Arquitectura Moderna',
    categoryFood: 'Gastronomía y Mercados',
    categoryCulture: 'Cultura y Aldeas Tradicionales',
    
    quickFinderTitle: 'Navegador de Transporte Aeropuerto a Destino',
    quickFinderSubtitle: 'Selecciona tu aeropuerto de llegada y el destino deseado para consultar la ruta más rápida, tarifas y duración.',
    departureAirport: 'Aeropuerto de Llegada',
    destinationSelect: 'Seleccionar Destino',
    findRouteBtn: 'Mostrar Ruta de Tránsito',
    icnAirport: 'Aeropuerto Internacional de Incheon (ICN)',
    gmpAirport: 'Aeropuerto Internacional de Gimpo (GMP)',
    durationLabel: 'Tiempo Estimado',
    fareLabel: 'Tarifa Estimada',
    transfersLabel: 'Transbordos',
    noTransfers: 'Directo (0 transbordos)',
    transferTimes: 'transbordos',
    
    viewTransitBtn: 'Ver Ruta desde el Aeropuerto',
    viewDetails: 'Ver Detalles',
    icnTab: 'Desde Aeropuerto Incheon (ICN)',
    gmpTab: 'Desde Aeropuerto Gimpo (GMP)',
    overviewTab: 'Resumen y Puntos Clave',
    transitTab: 'Pasos de Transporte Público',
    limousineTab: 'Opción Autobús Limusina',
    tipsTab: 'Consejos Útiles',
    routeTimeline: 'Cronograma Paso a Paso',
    openInGoogleMaps: 'Abrir en Google Maps',
    openInKakaoMap: 'Abrir en KakaoMap (Recomendado en Corea)',
    openInNaverMap: 'Abrir en Naver Map',
    recommendedRoute: 'Ruta Recomendada en Transporte Público',
    limousineBusRoute: 'Ruta Directa en Autobús Limusina del Aeropuerto',
    admissionFee: 'Tarifa de Entrada',
    operatingHours: 'Horario de Atención',
    addressLabel: 'Dirección',
    highlightsLabel: 'Lo Más Destacado',
    travelTipsLabel: 'Consejos para Viajeros',
    bookmarkAdd: 'Guardar en Itinerario',
    bookmarkRemove: 'Quitar de Guardados',
    savedAttractions: 'Atracciones Guardadas',
    noSavedAttractions: 'Aún no has guardado ninguna atracción. ¡Haz clic en el icono de marcador para organizar tu itinerario!',
    
    transitRulesTitle: 'Reglas Esenciales de Tránsito y Transporte Aeroportuario',
    transitRulesSubtitle: 'Todo lo que los turistas internacionales deben saber sobre trenes, metro, autobuses, equipaje y tarjetas de transporte.',
    cardsComparisonTitle: 'Tarjetas de Transporte: ¿Cuál Deberías Elegir?',
    cardsComparisonSubtitle: 'Comparación completa entre T-Money, WOWPASS y Climate Card de Seúl.',
    etiquetteTitle: 'Normas y Etiqueta en el Transporte Público de Corea',
    appsTitle: 'Apps de Navegación Recomendadas para Corea',
    appsSubtitle: 'Debido a regulaciones locales sobre mapas en Corea, Google Maps tiene limitaciones en rutas a pie. Recomendamos instalar KakaoMap o Naver Map.',
    
    contactUs: 'Contacto y Soporte',
    contactSubtitle: '¿Tienes dudas sobre rutas de transporte o necesitas recomendaciones? Escríbenos por correo electrónico.',
    contactEmailLabel: 'Correo de Contacto',
    sendEmailBtn: 'Enviar Consulta por Correo',
    copyEmailBtn: 'Copiar Correo Electrónico',
    copiedNotice: '¡Dirección de correo copiada al portapapeles!',
    emergencyTitle: 'Asistencia Turística y Emergencias 24/7',
    emergency1330: 'Línea de Ayuda Turística 1330 (Disponible 24/7 en inglés, chino y japonés)',
    emergency112: '112 Policía (Emergencias)',
    emergency119: '119 Bomberos y Emergencias Médicas',
    copyright: '© 2026 Guía de Viajes de Corea (Korea Travel Guide). Todos los derechos reservados.',
    allRightsReserved: 'Diseñado para guiar a los viajeros de todo el mundo en su visita a Corea del Sur.',
    
    arexExpress: 'Tren Expreso AREX (Directo)',
    arexAllStop: 'Tren Local AREX (Todas las estaciones)',
    subwayMetro: 'Metro de Seúl',
    limousineBus: 'Autobús Limusina del Aeropuerto',
    walkStep: 'Caminata corta',
    ktxTrain: 'Tren de Alta Velocidad KTX',
    flightTransit: 'Vuelo Nacional',
    
    verifiedRoutesCount: '39 Lugares Top',
    verifiedRoutesLabel: 'En 4 Destinos Emblemáticos',
    languagesCount: '5 Idiomas',
    languagesLabel: 'English, 中文, 日本語, Español, 한국어',
    airportsCoveredCount: 'ICN & GMP',
    airportsCoveredLabel: 'Cobertura de Aeropuertos Principales',
    regionsCount: '4 Regiones',
    regionsLabel: 'Seúl, Busán, Gyeongju, Jeju',
  },
  ko: {
    siteTitle: 'Korea Travel Guide: Top Attractions & Airport Transit Rules',
    siteSubtitle: '외국인 관광객을 위한 한국 주요 여행지 안내 및 인천(ICN)·김포(GMP) 공항 출발 대중교통 환승 가이드.',
    heroHeadline: '공항에서 바로 떠나는 스마트 한국 여행 가이드',
    heroSubheadline: '서울, 부산, 경주, 제주도 핵심 명소 총망라. 공항철도(AREX), KTX 고속열차, 지하철, 리무진 버스 상세 환승 경로를 직관적으로 안내합니다.',
    searchPlaceholder: '명소 이름, 고궁, 타워, 해변, 지하철 노선 검색...',
    filterAll: '전체 지역 (39곳)',
    filterSeoul: '서울 (12곳)',
    filterBusan: '부산 (7곳)',
    filterGyeongju: '경주 (9곳)',
    filterJeju: '제주도 (11곳)',
    regionDescSeoul: '서울은 전통과 현대가 조화를 이루는 매력적인 도시입니다.',
    regionDescBusan: '한국의 제2의 도시이자 아름다운 바다를 품고 있는 항구 도시입니다.',
    regionDescGyeongju: '도시 전체가 박물관이라 불릴 만큼 역사적 가치가 높은 고도입니다.',
    regionDescJeju: '이국적인 자연 풍경을 즐길 수 있는 최고의 휴양지입니다.',
    categoryAll: '전체 카테고리',
    categoryHistory: '역사 & 고궁',
    categoryShopping: '쇼핑 & 패션',
    categoryNature: '자연 & 오션뷰',
    categoryUrban: '랜드마크 & 현대건축',
    categoryFood: '미식 & 전통시장',
    categoryCulture: '문화 & 한옥마을',
    
    quickFinderTitle: '공항-명소 대중교통 빠른 길찾기',
    quickFinderSubtitle: '도착 공항과 가고자 하는 여행지를 선택하면 소요 시간, 예상 요금, 최적 환승 경로를 즉시 확인할 수 있습니다.',
    departureAirport: '도착 공항',
    destinationSelect: '목적지 선택',
    findRouteBtn: '환승 경로 조회',
    icnAirport: '인천국제공항 (ICN)',
    gmpAirport: '김포국제공항 (GMP)',
    durationLabel: '예상 소요시간',
    fareLabel: '예상 교통요금',
    transfersLabel: '환승 횟수',
    noTransfers: '직통 (환승 0회)',
    transferTimes: '회 환승',
    
    viewTransitBtn: '공항 출발 경로 보기',
    viewDetails: '상세 정보',
    icnTab: '인천공항(ICN) 출발',
    gmpTab: '김포공항(GMP) 출발',
    overviewTab: '명소 소개 & 하이라이트',
    transitTab: '대중교통 환승 상세',
    limousineTab: '공항 리무진 버스/직통',
    tipsTab: '여행 꿀팁 & 안내',
    routeTimeline: '단계별 이동 타임라인',
    openInGoogleMaps: '구글 맵(Google Maps) 길찾기',
    openInKakaoMap: '카카오맵(KakaoMap) 길찾기 (한국 추천)',
    openInNaverMap: '네이버 지도(Naver Map) 길찾기',
    recommendedRoute: '추천 대중교통 경로 (철도/지하철/KTX)',
    limousineBusRoute: '공항 리무진 버스 직통 경로',
    admissionFee: '입장료 및 관람료',
    operatingHours: '운영 시간',
    addressLabel: '상세 주소',
    highlightsLabel: '주요 관람 포인트',
    travelTipsLabel: '외국인 여행자를 위한 유용한 팁',
    bookmarkAdd: '일정에 저장하기',
    bookmarkRemove: '저장 해제',
    savedAttractions: '저장한 여행지 목록',
    noSavedAttractions: '아직 저장된 여행지가 없습니다. 관심 있는 명소의 북마크 아이콘을 눌러 나만의 여행 일정을 만들어 보세요!',
    
    transitRulesTitle: '한국 대중교통 및 공항 환승 필수 규칙',
    transitRulesSubtitle: '외국인 관광객을 위한 공항철도, 지하철, 버스 탑승 룰, 수하물 규정 및 교통카드 완벽 가이드.',
    cardsComparisonTitle: '교통카드 비교: 어떤 카드를 사야 할까요?',
    cardsComparisonSubtitle: '티머니(T-Money), 와우패스(WOWPASS), 기후동행카드 장단점 및 추천 대상.',
    etiquetteTitle: '한국 지하철 & 대중교통 이용 에티켓',
    appsTitle: '한국 여행 필수 지도 & 번역 앱 추천',
    appsSubtitle: '국내 지도 데이터 법률로 인해 구글 맵의 도보 안내는 제한됩니다. 카카오맵 또는 네이버 지도를 적극 추천합니다.',
    
    contactUs: '문의 및 연락처',
    contactSubtitle: '공항 경로 및 한국 여행 관련 궁금한 점은 언제든지 문의해 주세요.',
    contactEmailLabel: '담당자 이메일',
    sendEmailBtn: '이메일로 문의하기',
    copyEmailBtn: '이메일 주소 복사',
    copiedNotice: '이메일 주소가 클립보드에 복사되었습니다!',
    emergencyTitle: '24시간 관광 안내 및 긴급 전화',
    emergency1330: '1330 한국관광공사 종합관광안내 (영어, 중국어, 일본어 24시간 연중무휴)',
    emergency112: '112 경찰 긴급 신고',
    emergency119: '119 소방 및 구급 신고',
    copyright: '© 2026 Korea Travel Guide. All rights reserved.',
    allRightsReserved: '외국인 관광객의 원활하고 즐거운 한국 여행을 지원합니다.',
    
    arexExpress: '공항철도 직통열차 (AREX Express)',
    arexAllStop: '공항철도 일반열차 (AREX All-Stop)',
    subwayMetro: '수도권 지하철',
    limousineBus: '공항 리무진 버스',
    walkStep: '도보 이동',
    ktxTrain: 'KTX 고속철도',
    flightTransit: '국내선 항공편',
    
    verifiedRoutesCount: '39개 핵심 명소',
    verifiedRoutesLabel: '서울·부산·경주·제주 4대 명소',
    languagesCount: '5개 언어 지원',
    languagesLabel: 'English, 中文, 日本語, Español, 한국어',
    airportsCoveredCount: 'ICN & GMP',
    airportsCoveredLabel: '인천·김포 양대 공항 완벽 지원',
    regionsCount: '4개 핵심 권역',
    regionsLabel: '서울, 부산, 경주, 제주도',
  },
};

export const languageOptions: { code: Language; label: string; nativeLabel: string; flag: string; country: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇺🇸', country: 'Global / US' },
  { code: 'ko', label: '한국어', nativeLabel: '한국어', flag: '🇰🇷', country: '대한민국' },
  { code: 'zh', label: '中文 (简体)', nativeLabel: '中文', flag: '🇨🇳', country: '中国' },
  { code: 'ja', label: '日本語', nativeLabel: '日本語', flag: '🇯🇵', country: '日本' },
  { code: 'es', label: 'Español', nativeLabel: 'Español', flag: '🇪🇸', country: 'España / LatAm' },
];
