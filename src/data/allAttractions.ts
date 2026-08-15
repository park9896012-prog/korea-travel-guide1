import { Attraction, Language, Region, Category } from '../types';
import { seoulAttractions } from './attractionsSeoul';
import { busanAttractions } from './attractionsBusan';
import { gyeongjuAttractions } from './attractionsGyeongju';
import { jejuAttractions } from './attractionsJeju';

export const allAttractions: Attraction[] = [
  ...seoulAttractions,
  ...busanAttractions,
  ...gyeongjuAttractions,
  ...jejuAttractions,
];

export interface RegionDetail {
  id: Region;
  name: Record<Language, string>;
  koreanName: string;
  tagline: Record<Language, string>;
  overview: Record<Language, string>;
  heroImage: string;
  badge: string;
  color: string;
  accentColor: string;
  coordinates: {
    lat: number;
    lng: number;
    zoom: number;
  };
  mapSvgPosition: {
    x: number;
    y: number;
    radius: number;
  };
  airportAccess: {
    icn: Record<Language, string>;
    gmp: Record<Language, string>;
    recommendedMode: Record<Language, string>;
    avgDuration: string;
  };
  mustTryFoods: {
    name: Record<Language, string>;
    description: Record<Language, string>;
  }[];
  travelTips: Record<Language, string[]>;
  bestSeasons: Record<Language, string>;
}

export const regionDetails: Record<Region, RegionDetail> = {
  all: {
    id: 'all',
    name: {
      en: 'All of South Korea',
      zh: '全韩国',
      ja: '大韓民国全土',
      es: 'Todo Corea del Sur',
      ko: '대한민국 전역',
    },
    koreanName: '대한민국',
    tagline: {
      en: 'From the neon metropolises to serene coastal retreats and ancient dynasties.',
      zh: '从摩登繁华的都市风光到千年历史古都与翡翠海岛。',
      ja: '近代的な大都市から悠久の古都、エメラルド色の海原まで。',
      es: 'Desde rascacielos iluminados hasta costas tranquilas y dinastías milenarias.',
      ko: '화려한 현대 메트로폴리스부터 천년 고도와 천혜의 에메랄드 섬까지.',
    },
    overview: {
      en: 'Explore South Korea’s most iconic travel hubs connected by world-class high-speed KTX railways, scenic coastal expressways, and seamless airport transit from Incheon (ICN) and Gimpo (GMP).',
      zh: '探索韩国最具代表性的四大旅游胜地，借助世界一流的KTX高速铁路网络与仁川(ICN)、金浦(GMP)机场便捷交通，畅通无阻游历全境。',
      ja: '仁川・金浦空港からの直通アクセスや世界最高峰のKTX高速鉄道網で結ばれた韓国の主要4大エリアを網羅。',
      es: 'Explora los destinos más emblemáticos de Corea del Sur conectados por el tren de alta velocidad KTX y conexiones rápidas desde los aeropuertos ICN y GMP.',
      ko: '세계적인 수준의 KTX 고속철도와 인천(ICN)·김포(GMP) 공항발 대중교통망으로 연결된 대한민국 4대 핵심 관광 권역을 한눈에 살펴보세요.',
    },
    heroImage: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200&auto=format&fit=crop&q=80',
    badge: 'Nationwide (39 Attractions)',
    color: 'from-blue-600 to-indigo-700',
    accentColor: '#3B82F6',
    coordinates: {
      lat: 36.3,
      lng: 127.8,
      zoom: 7,
    },
    mapSvgPosition: {
      x: 50,
      y: 50,
      radius: 40,
    },
    airportAccess: {
      icn: {
        en: 'Primary international hub for all global long-haul arrivals with direct AREX Express Trains.',
        zh: '韩国最大的主要国际口岸，设有机场快线直达首尔站。',
        ja: '韓国のメインゲートウェイ。直通の空港鉄道AREXでソウル駅へ最速43分。',
        es: 'Principal aeropuerto internacional con tren expreso AREX directo a la estación de Seúl.',
        ko: '대한민국의 관문이자 AREX 직통열차로 서울역까지 43분 연결되는 메인 국제공항.',
      },
      gmp: {
        en: 'City-adjacent domestic & short-haul hub with Subway Lines 5, 9, AREX, and Gimpo Goldline.',
        zh: '紧邻市区的国内线与周边国际枢纽，拥有地铁5号线、9号线及机场快线。',
        ja: '都心に極めて近く、地下鉄5・9号線および空港鉄道が直結する国内線・近距離国際線ハブ。',
        es: 'Aeropuerto cercano al centro urbano con metro Líneas 5, 9 y tren AREX.',
        ko: '서울 도심과 인접하며 지하철 5·9호선, 공항철도가 직결되는 핵심 공항.',
      },
      recommendedMode: {
        en: 'AREX to Seoul / KTX to Busan & Gyeongju / Flights to Jeju',
        zh: '首尔乘AREX / 釜山庆州乘KTX / 济州乘国内航班',
        ja: 'ソウルはAREX / 釜山・慶州はKTX / 済州は国内線フライト',
        es: 'AREX a Seúl / KTX a Busán y Gyeongju / Vuelo a Jeju',
        ko: '서울은 AREX / 부산·경주는 KTX / 제주는 국내선 비행기',
      },
      avgDuration: '43 min - 2.5 hrs',
    },
    mustTryFoods: [
      {
        name: { en: 'Korean BBQ (Samgyeopsal & Hanwoo)', zh: '韩式烤肉 (五花肉 & 韩牛)', ja: 'サムギョプサル＆韓牛焼肉', es: 'Barbacoa Coreana (Samgyeopsal y Hanwoo)', ko: '삼겹살 & 한우 숯불구이' },
        description: { en: 'Succulent grilled pork belly and premium marbled Korean beef served with leafy greens and side dishes.', zh: '焦香四溢的厚切烤五花肉与入口即化的顶级韩牛。', ja: '香ばしく焼き上げた豚バラ肉や極上韓牛をサンチュで包んで味わう韓国の定番。', es: 'Panceta de cerdo a la parrilla y ternera Hanwoo con guarniciones.', ko: '육즙 가득한 숯불 삼겹살과 최고급 마블링의 한우 구이.' },
      },
      {
        name: { en: 'Bibimbap & Kimchi Jjigae', zh: '全州拌饭 & 泡菜汤', ja: 'ビビンバ＆キムチチゲ', es: 'Bibimbap y Estofado Kimchi', ko: '돌솥비빔밥 & 묵은지 김치찌개' },
        description: { en: 'Warm rice bowl topped with seasoned mountain vegetables, gochujang, and rich simmering kimchi stew.', zh: '五彩时令野菜拌饭搭配香浓微辣的熟成泡菜锅。', ja: '彩り豊かなナムルとコチュジャンを混ぜる石焼ビビンバと濃厚なチゲ。', es: 'Arroz con verduras variadas y gochujang acompañado de estofado caliente.', ko: '나물과 고추장을 비벼 먹는 돌솥비빔밥과 깊은 맛의 김치찌개.' },
      },
    ],
    travelTips: {
      en: [
        'Get a T-Money or WOWPASS transportation card upon landing at ICN/GMP for nationwide subway and bus rides.',
        'Download KakaoMap or Naver Map for precise walking routes, as Google Maps has limited walking directions in Korea.',
        'Use the 1330 Korea Travel Hotline (free 24/7 in English, Chinese, Japanese).',
      ],
      zh: [
        '抵韩后在机场便利店或自动发卡机购买 T-Money 或 WOWPASS 交通卡，全韩通用。',
        '韩国本土推荐使用 KakaoMap 或 Naver Map 进行精准步行导航。',
        '遇到任何困难可拨打 1330 韩国旅游24小时多语种官方求助热线。',
      ],
      ja: [
        '空港到着時にT-moneyまたはWOWPASS交通カードを購入すると全国でスムーズに移動できます。',
        '韓国内の徒歩ナビゲーションにはKakaoMapまたはNaver Mapの利用が最適です。',
        '困った時は24時間日本語対応の「1330」韓国観光案内ホットラインへ。',
      ],
      es: [
        'Compra una tarjeta T-Money o WOWPASS al aterrizar en ICN/GMP para todo el transporte público.',
        'Descarga KakaoMap o Naver Map para una navegación a pie precisa.',
        'Llama al 1330 para asistencia turística 24/7 en varios idiomas.',
      ],
      ko: [
        '인천/김포공항 도착 즉시 티머니 또는 와우패스 카드를 구매하시면 전국 대중교통 이용이 편리합니다.',
        '국내 길찾기 및 도보 경로는 카카오맵 또는 네이버 지도를 추천합니다.',
        '여행 중 도움이 필요할 때는 1330 한국관광안내 핫라인(24시간 다국어 지원)을 이용하세요.',
      ],
    },
    bestSeasons: {
      en: 'Spring (April-May for Cherry Blossoms) & Autumn (September-November for Foliage)',
      zh: '春季 (4-5月 赏樱与花海) & 秋季 (9-11月 金秋红叶与银杏)',
      ja: '春（4〜5月の桜と新緑）＆ 秋（9〜11月の紅葉と銀杏）',
      es: 'Primavera (abril-mayo por cerezos) y Otoño (septiembre-noviembre por follaje dorado)',
      ko: '봄 (4~5월 벚꽃과 신록) 및 가을 (9~11월 단풍과 맑은 하늘)',
    },
  },
  seoul: {
    id: 'seoul',
    name: {
      en: 'Seoul Capital City',
      zh: '首尔特别市',
      ja: 'ソウル特別市',
      es: 'Seúl (Ciudad Capital)',
      ko: '서울특별시',
    },
    koreanName: '서울',
    tagline: {
      en: '600 years of royal heritage meets high-tech skyscrapers and trendy K-culture.',
      zh: '六百年古都风华与前沿科技潮流完美交融的动感大都会。',
      ja: '600年の王宮の歴史と最先端K-カルチャーが共存する魅力の都市。',
      es: '600 años de historia real se combinan con rascacielos y cultura K-Pop.',
      ko: '조선 600년 궁궐의 역사와 최첨단 K-컬처 트렌드가 공존하는 메가시티.',
    },
    overview: {
      en: 'Seoul is the pulsating heart of South Korea, where majestic Joseon palaces like Gyeongbokgung and Changdeokgung stand alongside neon-lit shopping hubs in Myeongdong and futuristic landmarks like Dongdaemun Design Plaza (DDP) and Lotte World Tower.',
      zh: '首尔是韩国的政治、经济与文化中心。景福宫、昌德宫等古老宫殿与明洞购物街、东大门设计广场(DDP)、乐天世界塔等现代地标交相辉映，24小时洋溢着蓬勃活力。',
      ja: '景福宮や昌徳宮などの荘厳な宮殿群から、明洞や弘大（ホンデ）の活気あるストリート、DDPやロッテワールドタワーといった近未来建築まで、多彩な顔を持つ大都市です。',
      es: 'Seúl es el corazón vibrante del país. Alberga los majestuosos palacios Joseon, los distritos de compras de Myeongdong e iconos futuristas como el DDP y la Lotte World Tower.',
      ko: '경복궁, 창덕궁 등 유서 깊은 궁궐과 명동, 홍대, 성수동의 트렌디한 거리, DDP와 롯데월드타워 같은 초현대적 랜드마크가 공존하는 세계적인 도시입니다.',
    },
    heroImage: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200&auto=format&fit=crop&q=80',
    badge: '12 Top Attractions',
    color: 'from-amber-600 to-red-600',
    accentColor: '#EF4444',
    coordinates: {
      lat: 37.5665,
      lng: 126.9780,
      zoom: 12,
    },
    mapSvgPosition: {
      x: 35,
      y: 22,
      radius: 12,
    },
    airportAccess: {
      icn: {
        en: 'AREX Express Train takes only 43 minutes directly to Seoul Station.',
        zh: '乘坐机场快线直通车 (AREX Express) 仅需 43 分钟直达首尔站。',
        ja: '直通列車AREXでソウル駅まで最速43分。一般列車でも約59分。',
        es: 'El tren AREX Express tarda solo 43 minutos directos a la Estación de Seúl.',
        ko: '공항철도 직통열차(AREX Express) 탑승 시 서울역까지 단 43분 직통.',
      },
      gmp: {
        en: 'Subway Line 5, 9, or AREX reach downtown Seoul in 20-30 minutes.',
        zh: '乘坐地铁 5号线、9号线或机场快线 20-30 分钟即可抵达市中心。',
        ja: '地下鉄5号線・9号線またはAREXで市内中心部へ約20〜30分。',
        es: 'Metro Líneas 5, 9 o AREX llegan al centro en 20-30 minutos.',
        ko: '지하철 5·9호선 또는 공항철도로 도심(홍대/광화문/강남)까지 20~30분 소요.',
      },
      recommendedMode: {
        en: 'AREX Express Train (to Seoul Station) or Metro Line 9 (to Gangnam)',
        zh: '机场快线直通车（至首尔站）或地铁9号线（至江南）',
        ja: '空港鉄道直通列車（ソウル駅行き）または地下鉄9号線（江南方面）',
        es: 'Tren AREX Express (a Seoul Station) o Metro Línea 9 (a Gangnam)',
        ko: '공항철도 직통열차(서울역 방면) 또는 9호선 급행(강남 방면)',
      },
      avgDuration: '43 - 60 min',
    },
    mustTryFoods: [
      {
        name: { en: 'Gwangjang Market Bindaetteok & Mayak Gimbap', zh: '广藏市场绿豆煎饼 & 麻药紫菜包饭', ja: '広蔵市場 ピンデトッ＆麻薬キンパ', es: 'Bindaetteok y Mayak Gimbap del Mercado Gwangjang', ko: '광장시장 녹두빈대떡 & 마약김밥' },
        description: { en: 'Crispy ground mung-bean pancakes sizzling in oil and addictive bite-sized seaweeds rice rolls.', zh: '热油现煎的金黄酥脆绿豆饼与蘸特制黄芥末酱的迷你紫菜包饭。', ja: 'カリッと揚げ焼きにした緑豆チヂミとマスタードソースで食べる一口キンパ。', es: 'Tortitas de judía mungo crujientes y rollitos de arroz con alga.', ko: '기름에 바삭하게 부쳐낸 고소한 녹두빈대떡과 겨자소스에 찍어 먹는 마약김밥.' },
      },
      {
        name: { en: 'Samgyetang (Ginseng Chicken Soup)', zh: '宫廷人参鸡汤', ja: '参鶏湯（サムゲタン）', es: 'Samgyetang (Sopa de Pollo al Ginseng)', ko: '토속촌 인삼 삼계탕' },
        description: { en: 'Whole young chicken stuffed with sticky rice, fresh Korean ginseng, garlic, and jujubes simmered in rich broth.', zh: '整只童子鸡塞满糯米、新鲜人参、大蒜与红枣慢火炖煮的养生药膳。', ja: '若鶏にもち米、高麗人参、ナツメを詰めてじっくり煮込んだ栄養満点の滋養食。', es: 'Pollo tierno relleno de arroz glutinoso y ginseng en caldo caliente.', ko: '영계 속에 찹쌀과 수삼, 대추, 마늘을 넣고 푹 고아낸 원기회복 보양식.' },
      },
    ],
    travelTips: {
      en: [
        'Wearing a Hanbok grants 100% free admission to Gyeongbokgung and other Joseon royal palaces.',
        'Use the Seoul Climate Card (기후동행카드) for unlimited 1/2/3-day subway & bus travel inside Seoul.',
        'N Seoul Tower and Bukchon Hanok Village have quiet neighborhood rules; please respect residents.',
      ],
      zh: [
        '租借身着传统韩服可免费入场景福宫、昌德宫等首尔四大古宫。',
        '短期游客可购买首尔“气候同行卡”观光券（1/2/3日券），无限次畅乘首尔市内地铁与公交。',
        '北村韩屋村为居民日常居住区，游览时请保持安静并遵守参观开放时间。',
      ],
      ja: [
        '韓服（チマチョゴリ）を着用すると景福宮などの古宮入場料が無料になります。',
        'ソウル市内を集中的に回るなら乗り放題の「気候同行カード観光券」が便利でお得です。',
        '北村韓屋村は一般の住宅地のため、静かにマナーを守って散策しましょう。',
      ],
      es: [
        'Vestir Hanbok tradicional otorga entrada gratuita a Gyeongbokgung y los demás palacios reales.',
        'Utiliza la Climate Card de Seúl para viajes ilimitados en metro y autobús durante 1, 2 o 3 días.',
        'Respeta el silencio en Bukchon Hanok Village ya que es un vecindario residencial real.',
      ],
      ko: [
        '한복 착용 시 경복궁, 창덕궁, 창경궁, 덕수궁 무료입장이 가능합니다.',
        '서울 시내를 집중적으로 여행할 때는 단기 기후동행카드(1/2/3/5일권)를 활용하면 경제적입니다.',
        '북촌한옥마을은 실제 주민 거주지역이므로 정숙 관람 규칙을 준수해 주세요.',
      ],
    },
    bestSeasons: {
      en: 'Spring (April) & Autumn (October) with crisp 18-22°C temperatures.',
      zh: '春季 (4月 樱花盛开) & 秋季 (10月 银杏红叶与清爽天气)',
      ja: '春（4月の桜）＆ 秋（10月の銀杏と紅葉のベストシーズン）',
      es: 'Primavera (abril) y Otoño (octubre) con temperaturas ideales de 18-22°C.',
      ko: '봄(4월 벚꽃 시즌)과 가을(10월 쾌적한 날씨와 고궁 단풍 절정기).',
    },
  },
  busan: {
    id: 'busan',
    name: {
      en: 'Busan Maritime City',
      zh: '釜山广域市',
      ja: '釜山広域市',
      es: 'Busán (Ciudad Marítima)',
      ko: '부산광역시',
    },
    koreanName: '부산',
    tagline: {
      en: 'Dynamic coastal metropolis famed for sandy beaches, cliffside temples, and fresh seafood.',
      zh: '坐拥绝美海湾、悬崖古刹与生猛海鲜的韩国第一大海港都市。',
      ja: '美しいビーチ、海に面した絶景寺院、新鮮な海鮮料理が魅力の海洋都市。',
      es: 'Metrópoli costera famosa por playas doradas, templos en acantilados y mariscos frescos.',
      ko: '해운대 백사장과 해동용궁사, 자갈치시장 등 바다의 활력이 넘쳐나는 대한민국 제2의 도시.',
    },
    overview: {
      en: 'Busan is South Korea’s vibrant southern gateway. Known worldwide for Haeundae and Gwangalli beaches, the dramatic seaside temple Haedong Yonggungsa perched directly on ocean cliffs, colorful Gamcheon Culture Village, and bustling Jagalchi Fish Market.',
      zh: '釜山是韩国第二大城市与最大的港口。海云台与广安里拥有迷人的海滨风光；海东龙宫寺依山傍海矗立于悬崖峭壁之上；甘川文化村依山而建宛若童话；札嘎其市场则是品尝鲜活海鲜的必到之处。',
      ja: '海雲台（ヘウンデ）や広安里（クァンアンリ）のビーチ、岩礁の上に建つ海東龍宮寺（ヘドンヨングンサ）、カラフルな甘川文化村、活気あふれるチャガルチ市場など魅力が凝縮された港町。',
      es: 'La segunda ciudad más grande de Corea, famosa por sus playas Haeundae y Gwangalli, el templo costero Haedong Yonggungsa sobre las rocas del mar y la colorida aldea Gamcheon.',
      ko: '해운대와 광안리 해변, 바다 절벽 위에 세워진 해동용궁사, 알록달록한 감천문화마을, 생동감 넘치는 자갈치시장까지 바다의 다채로운 매력을 간직한 해양 관광 수도입니다.',
    },
    heroImage: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=1200&auto=format&fit=crop&q=80',
    badge: '7 Top Attractions',
    color: 'from-cyan-600 to-blue-700',
    accentColor: '#06B6D4',
    coordinates: {
      lat: 35.1796,
      lng: 129.0756,
      zoom: 11,
    },
    mapSvgPosition: {
      x: 75,
      y: 70,
      radius: 12,
    },
    airportAccess: {
      icn: {
        en: 'AREX to Seoul Station (43 min) -> KTX Bullet Train to Busan Station (2 hr 15 min).',
        zh: '仁川机场乘AREX直通车至首尔站 (43分) -> 换乘KTX高铁直达釜山站 (2小时15分)。',
        ja: '仁川空港からAREXでソウル駅へ（43分）-> KTXで釜山駅へ直行（約2時間15分）。',
        es: 'AREX a Seoul Station (43 min) -> Tren bala KTX a Busan Station (2 h 15 min).',
        ko: '인천공항 AREX로 서울역 이동(43분) -> KTX 고속철도로 부산역 직통(2시간 15분).',
      },
      gmp: {
        en: 'Direct domestic flight to Gimhae Airport PUS (55 min) OR AREX -> KTX from Seoul.',
        zh: '金浦直飞釜山金海机场 PUS (55分钟) 或乘高铁 KTX (2小时15分)。',
        ja: '金浦空港から金海空港（PUS）へ国内線直行フライト（55分）またはKTX。',
        es: 'Vuelo nacional directo de GMP al Aeropuerto Gimhae (55 min) o KTX desde Seúl.',
        ko: '김포공항에서 김해공항(PUS)행 국내선 직항(55분) 또는 서울역 KTX 이용.',
      },
      recommendedMode: {
        en: 'KTX Bullet Train (Seoul Station -> Busan Station)',
        zh: 'KTX 高速铁路 (首尔站 -> 釜山站)',
        ja: 'KTX高速鉄道（ソウル駅 -> 釜山駅）',
        es: 'Tren Bala KTX (Estación de Seúl -> Estación de Busán)',
        ko: 'KTX 고속열차 (서울역 -> 부산역)',
      },
      avgDuration: '2.5 - 3 hrs',
    },
    mustTryFoods: [
      {
        name: { en: 'Busan Dwaeji Gukbap (Pork Rice Soup)', zh: '釜山猪肉汤饭', ja: '釜山テジクッパ（豚クッパ）', es: 'Dwaeji Gukbap de Busán (Sopa de Cerdo y Arroz)', ko: '부산 명품 돼지국밥' },
        description: { en: 'Hearty, comforting pork bone broth filled with tender sliced pork served with chives and salted shrimp.', zh: '以猪骨长时间熬煮的浓郁清香高汤，搭配鲜嫩猪肉片、韭菜与虾酱。', ja: '豚骨をじっくり煮込んだコク深いスープに柔らかい豚肉とニラを入れた釜山ソウルフード。', es: 'Caldo reconfortante de huesos de cerdo con finas lonchas de carne tierna.', ko: '진하게 우려낸 돼지 사골 육수에 부드러운 수육과 부추를 넣어 말아먹는 부산의 소울푸드.' },
      },
      {
        name: { en: 'Fresh Seafood at Jagalchi & Milmyeon', zh: '札嘎其生鱼片 & 釜山小麦冷面', ja: 'チャガルチの新鮮刺身＆釜山ミルミョン', es: 'Mariscos de Jagalchi y Fideos Milmyeon', ko: '자갈치 활어회 & 시원한 부산밀면' },
        description: { en: 'Living seafood chosen directly from market tanks paired with refreshing chilled wheat noodles.', zh: '在市场水箱现选鲜活海产现切生鱼片，搭配冰爽酸甜的釜山特色麦面。', ja: '市場のいけすから選ぶ新鮮な刺身と、冷たい牛骨スープでいただく名物小麦麺。', es: 'Pescado fresco seleccionado directamente de las peceras y fideos de trigo fríos.', ko: '수조에서 갓 잡은 싱싱한 활어회와 살얼음 동동 띄운 매콤달콤한 밀면.' },
      },
    ],
    travelTips: {
      en: [
        'Visit Haedong Yonggungsa early in the morning (before 9:00 AM) to avoid tour crowds and see ocean sunlight.',
        'The Haeundae Blueline Park coastal capsule train should be reserved online in advance for sunset times.',
        'Use Busan Metro Line 2 to easily reach Haeundae, Gwangalli, and Centum City.',
      ],
      zh: [
        '建议上午9:00前抵达海东龙宫寺，避开旅行团大巴并欣赏清晨海面波光粼粼的金色阳光。',
        '海云台蓝线公园天空胶囊列车（Blueline Park）非常火爆，傍晚日落班次需提前在官网预约。',
        '搭乘釜山地铁2号线可轻松串联海云台、广安里及Centum City新世界百货。',
      ],
      ja: [
        '海東龍宮寺は午前9時前の早い時間に訪れると混雑を避けて朝日と青い海の絶景を楽しめます。',
        '海雲台ブルーラインパークのスカイカプセルは日没の時間帯が大人気のため事前WEB予約を推奨。',
        '地下鉄2号線を利用すると海雲台・広安里・センタムシティ間をスムーズに移動できます。',
      ],
      es: [
        'Visita Haedong Yonggungsa antes de las 9:00 AM para evitar multitudes.',
        'Reserva el tren cápsula de Haeundae Blueline Park con antelación para el atardecer.',
        'Usa la Línea 2 del metro de Busán para moverte fácilmente entre playas.',
      ],
      ko: [
        '해동용궁사는 아침 9시 이전에 방문하시면 단체 관광객을 피해 바다 위 아침 햇살을 여유롭게 감상할 수 있습니다.',
        '해운대 블루라인파크 스카이캡슐은 일몰 시간대 탑승권이 빠르게 매진되므로 온라인 사전 예약을 권장합니다.',
        '부산 지하철 2호선을 이용하면 해운대, 광안리, 센텀시티를 편리하게 이동할 수 있습니다.',
      ],
    },
    bestSeasons: {
      en: 'Summer (July-August for beach energy) & Autumn (October for Busan Film Festival).',
      zh: '夏季 (7-8月 盛夏海滩风情) & 秋季 (10月 釜山国际电影节与烟花节)',
      ja: '夏（7〜8月のビーチリゾート）＆ 秋（10月の釜山国際映画祭と花火大会）',
      es: 'Verano (julio-agosto por playas) y Otoño (octubre por el Festival de Cine de Busán).',
      ko: '여름(7~8월 활기찬 해수욕장) 및 가을(10월 부산국제영화제 & 광안리 불꽃축제).',
    },
  },
  gyeongju: {
    id: 'gyeongju',
    name: {
      en: 'Gyeongju Millennium City',
      zh: '庆州历史古都',
      ja: '慶州（キョンジュ）古都',
      es: 'Gyeongju (Ciudad del Milenio)',
      ko: '경상북도 경주시',
    },
    koreanName: '경주',
    tagline: {
      en: '"The museum without walls" preserving the 1,000-year golden era of the ancient Silla Kingdom.',
      zh: '“没有屋顶的露天博物馆”，完整保存新罗王朝千年辉煌灿烂的黄金文明。',
      ja: '「屋根のない博物館」と称される千年の都。新羅王国の至宝が息づく世界遺産の宝庫。',
      es: '"El museo sin paredes" que preserva mil años de la dinastía Silla.',
      ko: '찬란했던 신라 천년의 역사와 유네스코 세계문화유산이 살아 숨 쉬는 지붕 없는 노천 박물관.',
    },
    overview: {
      en: 'Gyeongju served as the capital of the Silla Dynasty for nearly a thousand years. It is home to UNESCO World Heritage treasures including Bulguksa Temple, Seokguram Grotto, ancient royal burial mounds in Daereungwon, Cheomseongdae (the oldest astronomical observatory in Asia), and the illuminated night reflection at Donggung Palace and Wolji Pond.',
      zh: '庆州是新罗王朝延续千年的帝都。整座城市密布联合国世界文化遗产：佛国寺与石窟庵展示了石雕佛艺之巅；大陵苑绿草如茵的巨大王陵群壮丽雄浑；东方现存最古老的天文台瞻星台与东宫月池梦幻夜景更是震撼人心。',
      ja: '新羅王朝の都として約1,000年間栄えた古都。ユネスコ世界遺産の仏国寺や石窟庵、巨大な王陵が連なる大陵苑、アジア最古の天文台・瞻星台（チョムソンデ）、東宮と月池（雁鴨池）の幻想的な夜景ライトアップが見どころです。',
      es: 'Capital del Reino de Silla durante casi mil años. Alberga monumentos UNESCO como Bulguksa, Seokguram, las tumbas reales de Daereungwon y el observatorio Cheomseongdae.',
      ko: '신라 992년의 수도로서 도시 전체가 유네스코 세계문화유산입니다. 불국사와 석굴암, 거대한 고분군이 모인 대릉원, 동양 최고(最古)의 천문대 첨성대, 야경이 환상적인 동궁과 월지(안압지)가 유명합니다.',
    },
    heroImage: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=1200&auto=format&fit=crop&q=80',
    badge: '9 Top Attractions',
    color: 'from-emerald-600 to-teal-700',
    accentColor: '#10B981',
    coordinates: {
      lat: 35.8562,
      lng: 129.2247,
      zoom: 12,
    },
    mapSvgPosition: {
      x: 72,
      y: 55,
      radius: 12,
    },
    airportAccess: {
      icn: {
        en: 'AREX to Seoul Station -> KTX Bullet Train to Singyeongju Station (2 hrs) -> Bus #700 into city.',
        zh: '仁川机场乘AREX至首尔站 -> 换乘KTX至新庆州站 (2小时) -> 换乘700路公交进城。',
        ja: '仁川空港からAREXでソウル駅へ -> KTXで新慶州駅へ（約2時間）-> 市内バス700番。',
        es: 'AREX a Seoul Station -> KTX a Singyeongju (2 hrs) -> Bus 700 al centro.',
        ko: '인천공항 AREX로 서울역 이동 -> KTX 고속열차로 신경주역(2시간) -> 700번 버스로 시내 진입.',
      },
      gmp: {
        en: 'AREX to Seoul Station -> KTX to Singyeongju Station OR flight to Ulsan/Busan.',
        zh: '金浦乘AREX至首尔站 -> KTX至新庆州站 或飞抵蔚山/金海机场。',
        ja: '金浦からAREXでソウル駅へ -> KTXで新慶州駅へ直行。',
        es: 'AREX a Seoul Station -> KTX a Singyeongju.',
        ko: '김포공항에서 AREX로 서울역 이동 -> KTX 탑승하여 신경주역 하차.',
      },
      recommendedMode: {
        en: 'KTX Bullet Train to Singyeongju (Gyeongju) Station',
        zh: 'KTX 高铁至新庆州（庆州）站',
        ja: 'KTX高速鉄道で新慶州（慶州）駅へ',
        es: 'Tren Bala KTX a Singyeongju (Gyeongju)',
        ko: 'KTX 고속열차로 신경주역(경주역) 이동',
      },
      avgDuration: '2 hr 10 min',
    },
    mustTryFoods: [
      {
        name: { en: 'Hwangnam-ppang (Gyeongju Bread)', zh: '庆州皇南饼', ja: '皇南パン（ファンナムパン）', es: 'Hwangnam-ppang (Pastel de Gyeongju)', ko: '원조 황남빵' },
        description: { en: 'Thin handmade pastry stuffed generously with smooth, sweet red bean paste baked to golden perfection since 1939.', zh: '自1939年传承至今的经典点心，皮薄馅大，填满香甜细腻的红豆沙馅。', ja: '1939年創業の伝統菓子。薄い皮の中に甘さ控えめの極上こしあんがぎっしり詰まった名物。', es: 'Pastel tradicional horneado relleno de pasta de judía roja dulce.', ko: '1939년부터 이어져 온 얇은 피 속에 달콤한 팥앙금이 듬뿍 들어간 경주 대표 명물 빵.' },
      },
      {
        name: { en: 'Ssambap (Korean Rice Lettuce Wraps)', zh: '庆州大陵苑包饭套餐', ja: '慶州サムバプ定食', es: 'Ssambap de Gyeongju', ko: '대릉원 쌈밥 정식' },
        description: { en: 'Lavish traditional royal table featuring 20+ side dishes, grilled meats, stews, and fresh leafy greens.', zh: '包含20余种精美小菜、秘制酱肉与新鲜有机生菜叶的传统宫廷级包饭盛宴。', ja: '20種類以上のおかずと新鮮な葉野菜、お肉料理がテーブルいっぱいに並ぶ豪華な定食。', es: 'Banquete tradicional con más de 20 platillos acompañantes y verduras frescas.', ko: '20여 가지의 정갈한 반찬과 신선한 쌈 채소, 뚝배기 찌개와 불고기가 한 상 가득 차려지는 쌈밥 정식.' },
      },
    ],
    travelTips: {
      en: [
        'Visit Donggung Palace and Wolji Pond after sunset (19:30+) for the breathtaking illuminated pavilion reflection.',
        'Rent a bicycle or electric scooter near Daereungwon to easily explore historic central tomb parks and Hwangnidan-gil.',
        'Cultural heritage admission fees to Bulguksa and major historical temples are completely free.',
      ],
      zh: [
        '务必在日落后（晚上19:30后）参观东宫与月池，欣赏灯光映照在湖面上的绝美倒影。',
        '在大陵苑旁租一辆自行车或轻便电动车，可轻松穿梭于皇理团路咖啡街与王陵古迹之间。',
        '自2023年起，佛国寺等庆州所有核心国立文化遗产已全面实行免费参观。',
      ],
      ja: [
        '東宮と月池（雁鴨池）は日没後（19:30以降）のライトアップ時間帯に訪れると息を呑む絶景が見られます。',
        '大陵苑周辺で自転車をレンタルすると、皇理団路（ファンリダンギル）のカフェ巡りや古墳群の散策が快適です。',
        '仏国寺をはじめとする主要な文化財施設は観覧料が無料化されています。',
      ],
      es: [
        'Visita el Palacio Donggung y el estanque Wolji después del atardecer para ver la iluminación.',
        'Alquila una bicicleta cerca de Daereungwon para recorrer los parques de tumbas y Hwangnidan-gil.',
        'La entrada al Templo Bulguksa y a los principales monumentos es gratuita.',
      ],
      ko: [
        '동궁과 월지(안압지)는 반드시 일몰 후(19:30 이후)에 방문하여 야경 조명과 연못 반영을 감상하세요.',
        '대릉원 인근에서 자전거 또는 전동스쿠터를 대여하면 첨성대, 교촌마을, 황리단길을 쾌적하게 둘러볼 수 있습니다.',
        '불국사를 비롯한 경주 주요 국보·보물 문화재 관람료는 전면 무료입니다.',
      ],
    },
    bestSeasons: {
      en: 'Spring (Cherry Blossoms at Bomun Lake in April) & Autumn (Pink Muhly at Cheomseongdae in October).',
      zh: '春季 (4月 普门湖万株樱花盛放) & 秋季 (10月 瞻星台粉黛乱子草与金秋银杏)',
      ja: '春（4月の普門湖畔の桜並木）＆ 秋（10月の瞻星台のピンクミューリーと紅葉）',
      es: 'Primavera (cerezos en el Lago Bomun en abril) y Otoño (Pink Muhly en Cheomseongdae en octubre).',
      ko: '봄(4월 보문호수 벚꽃 터널) 및 가을(10월 첨성대 핑크뮬리 군락과 서출지 은행나무).',
    },
  },
  jeju: {
    id: 'jeju',
    name: {
      en: 'Jeju Volcanic Island',
      zh: '济州特别自治道',
      ja: '済州特別自治道',
      es: 'Isla Volcánica de Jeju',
      ko: '제주특별자치도',
    },
    koreanName: '제주도',
    tagline: {
      en: 'UNESCO Triple Crown island of emerald seas, dormant volcanoes, and lush sub-tropical nature.',
      zh: '联合国教科文组织三冠王自然宝岛，坐拥翡翠碧海、万年火山与亚热带迷人风光。',
      ja: 'ユネスコ3冠に輝く世界自然遺産。エメラルドグリーンの海と火山景観が広がる癒しの楽園。',
      es: 'Isla volcánica Patrimonio de la UNESCO con mares color esmeralda y naturaleza subtropical.',
      ko: '유네스코 3관왕에 빛나는 세계자연유산이자 에메랄드빛 바다와 한라산을 품은 대한민국 최고의 힐링 섬.',
    },
    overview: {
      en: 'Jeju Island is South Korea’s premier holiday paradise, crowned by Hallasan Mountain (1,947m). Explore Seongsan Ilchulbong sunrise peak rising from ocean waves, pristine Manjanggul lava tube, turquoise beaches like Hyeopjae, and dramatic basalt cliff pillars at Jusangjeolli.',
      zh: '济州岛是韩国首屈一指的度假海岛。雄伟的汉拿山矗立于岛中央；从大海拔地而起的城山日出峰、神秘深邃的万丈窟熔岩洞、水清沙幼的挟才海水浴场以及大浦海岸柱状节理带，处处彰显大自然的鬼斧神工。',
      ja: '韓国最高峰の漢拏山（ハルラサン）を中心とする大自然の島。海上に突き出た城山日出峰、世界的な溶岩洞窟の万丈窟、挟才（ヒョプチェ）のエメラルドビーチ、大浦柱状節理など見どころが満載。',
      es: 'La isla vacacional más famosa de Corea. Ofrece el cráter volcánico de Seongsan Ilchulbong, el tubo de lava Manjanggul, las playas de aguas cristalinas de Hyeopjae y las columnas de Jusangjeolli.',
      ko: '해발 1,947m 한라산을 중심으로 사방으로 푸른 바다가 펼쳐진 섬입니다. 바다 위 분화구 성산일출봉, 신비로운 천연 용암동굴 만장굴, 에메랄드빛 협재해변, 웅장한 주상절리대까지 천혜의 자연을 품고 있습니다.',
    },
    heroImage: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=1200&auto=format&fit=crop&q=80',
    badge: '11 Top Attractions',
    color: 'from-emerald-500 to-green-600',
    accentColor: '#10B981',
    coordinates: {
      lat: 33.3846,
      lng: 126.5535,
      zoom: 10,
    },
    mapSvgPosition: {
      x: 35,
      y: 90,
      radius: 12,
    },
    airportAccess: {
      icn: {
        en: 'Domestic flight from ICN (seasonal) or AREX to Gimpo Airport (35 min) -> Flight to Jeju CJU (60 min).',
        zh: '仁川机场乘AREX至金浦机场 (35分) -> 换乘国内航班直飞济州机场 CJU (60分)。',
        ja: '仁川空港からAREXで金浦空港へ（35分）-> 国内線フライトで済州空港CJUへ（60分）。',
        es: 'AREX a Gimpo (35 min) -> Vuelo a Jeju CJU (60 min).',
        ko: '인천공항에서 AREX로 김포공항 이동(35분) -> 김포발 제주행 국내선 비행기 탑승(60분).',
      },
      gmp: {
        en: 'Frequent direct domestic flights depart Gimpo (GMP) every 10-15 minutes to Jeju (CJU) (60 min).',
        zh: '金浦机场国内线每 10-15 分钟便有一班直飞济州 (CJU) 的航班 (航程约60分钟)。',
        ja: '金浦空港から10〜15分間隔で済州空港行き直行便が運航（所要約60分）。',
        es: 'Vuelos frecuentes cada 10-15 minutos desde Gimpo a Jeju CJU (60 min).',
        ko: '김포공항 국내선에서 10~15분 간격으로 수시 출발하는 제주행 비행기 이용(약 60분 소요).',
      },
      recommendedMode: {
        en: 'Domestic Flight (GMP -> CJU, 60 min)',
        zh: '国内航班 (金浦 -> 济州, 60分钟)',
        ja: '国内線フライト（金浦 -> 済州、約60分）',
        es: 'Vuelo Nacional (GMP -> CJU, 60 min)',
        ko: '국내선 항공편 (김포공항 -> 제주공항, 60분)',
      },
      avgDuration: '1 hr 35 min',
    },
    mustTryFoods: [
      {
        name: { en: 'Jeju Black Pork BBQ & Hallabong Citrus', zh: '济州黑猪肉烤肉 & 汉拿峰柑橘', ja: '済州黒豚焼肉＆ハルラボンみかん', es: 'Barbacoa de Cerdo Negro de Jeju y Cítricos Hallabong', ko: '제주 흑돼지 구이 & 한라봉 디저트' },
        description: { en: 'Thick, flavorful Jeju Black Pork grilled over charcoal paired with anchovy meljeot dipping sauce and sweet Hallabong.', zh: '济州特产厚切黑猪肉搭配滚烫咸香的鳀鱼酱(Meljeot)，餐后再来一杯甘甜多汁的汉拿峰鲜榨果汁。', ja: '炭火で香ばしく焼いたブランド黒豚を熱々のメルジョッ（イワシ塩辛タレ）につけて味わう絶品。', es: 'Cerdo negro a la brasa con salsa de anchoas meljeot y mandarinas Hallabong.', ko: '도톰한 흑돼지 생구이를 멜젓에 찍어 먹는 풍미 가득한 맛과 달콤한 한라봉 주스.' },
      },
      {
        name: { en: 'Seafood Hotpot (Haemul Ttukbaegi) & Galchi Jorim', zh: '活海鲜砂锅 & 辣炖带鱼', ja: '海鮮トゥッペギ＆太刀魚の辛味煮（カルチジョリム）', es: 'Cazuela de Mariscos y Pez Sable Picante', ko: '활전복 해물뚝배기 & 제주 은갈치조림' },
        description: { en: 'Earthen pot brimming with live abalone, crab, and clams, alongside silver hairtail fish braised in spicy sauce.', zh: '盛满活鲍鱼、海蟹与贝类的鲜甜海鲜砂锅，以及长达1米的济州招牌辣炖银带鱼。', ja: '生きたアワビやワタリガニが豪快に入った海鮮鍋と、銀色に輝く太刀魚のピリ辛煮込み。', es: 'Cazuela hirviendo con abulón fresco, cangrejo y almejas con pez sable guisado.', ko: '싱싱한 활전복과 꽃게, 해물이 듬뿍 들어간 시원한 뚝배기와 매콤한 은갈치조림.' },
      },
    ],
    travelTips: {
      en: [
        'Rent a car at Jeju Airport for maximum freedom, or use the well-connected Jeju Express Red Bus routes (101, 102, 111, 181).',
        'Hallasan peak trails (Seongpanak & Gwaneumsa) require mandatory online reservation via the official national park website.',
        'Catch Haenyeo (female diver) live demonstrations daily at Seongsan Ilchulbong at 13:30 and 15:00.',
      ],
      zh: [
        '济州岛面积辽阔，租车自驾最为便捷；不自驾也可乘坐四通八达的红色急行大巴（101、102、111、181等）。',
        '汉拿山登顶路线（城板岳与观音寺）必须提前在国立公园官网实名预约登顶名额。',
        '城山日出峰下每日 13:30 和 15:00 均有济州海女潜水捕捞实演，不可错过。',
      ],
      ja: [
        '済州空港でのレンタカー利用が最も自由度が高く便利ですが、急行バス（101、102、111、181番など）も充実。',
        '漢拏山山頂登山（城板岳・観音寺コース）は国立公園公式サイトでの事前WEB予約が必須です。',
        '城山日出峰の海岸では毎日13:30と15:00に海女の実演が行われます。',
      ],
      es: [
        'Alquila un coche en el aeropuerto o utiliza las líneas de autobús Express (101, 102, 111, 181).',
        'Para subir a la cima de Hallasan se requiere reserva previa online obligatoria.',
        'No te pierdas la demostración de buceo de las Haenyeo a las 13:30 y 15:00 en Seongsan Ilchulbong.',
      ],
      ko: [
        '제주공항 렌터카 이용이 가장 편리하며, 뚜벅이 여행 시 급행버스(101, 102, 111, 181, 600번 등)가 잘 갖춰져 있습니다.',
        '한라산 정상(성판악/관음사) 등산 시 한라산국립공원 홈페이지 사전 예약이 필수입니다.',
        '성산일출봉 해안에서는 매일 13:30, 15:00에 유네스코 해녀 물질 공연이 무료로 열립니다.',
      ],
    },
    bestSeasons: {
      en: 'Spring (Canola flowers in March-April) & Summer/Autumn (June-October for beaches and trekking).',
      zh: '春季 (3-4月 油菜花盛开) & 夏秋季 (6-10月 玩海度假与汉拿山徒步)',
      ja: '春（3〜4月の菜の花と桜）＆ 夏・秋（6〜10月の海遊びとトレッキング）',
      es: 'Primavera (marzo-abril por flores de colza) y Verano/Otoño (playas y senderismo).',
      ko: '봄(3~4월 유채꽃과 벚꽃) 및 여름·가을(6~10월 해변 휴양과 오름 트레킹).',
    },
  },
};
