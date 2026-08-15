import React, { useState } from 'react';
import { Language, TransitCardGuide, TransitRuleTopic } from '../types';
import { transitCardGuides, transitRules } from '../data/transitRules';
import {
  CreditCard,
  Train,
  Plane,
  AlertTriangle,
  HelpCircle,
  CheckCircle2,
  XCircle,
  PhoneCall,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Coins,
  Luggage,
  Sparkles,
  Info
} from 'lucide-react';

interface TransitRulesSectionProps {
  currentLanguage: Language;
}

export const TransitRulesSection: React.FC<TransitRulesSectionProps> = ({ currentLanguage }) => {
  const [selectedCard, setSelectedCard] = useState<string>('tmoney');
  const [openTopicId, setOpenTopicId] = useState<string>('arex_guide');

  const activeCard = transitCardGuides.find((c) => c.id === selectedCard) || transitCardGuides[0];

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
          <CreditCard className="w-3.5 h-3.5" />
          <span>
            {currentLanguage === 'ko'
              ? '외국인 필수 교통 가이드'
              : 'Essential Transit Cards & Guidelines'}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {currentLanguage === 'ko'
            ? '공항 철도 & 한국 대중교통 이용 수칙'
            : currentLanguage === 'zh'
            ? '韩国交通卡全攻略与机场乘车规则'
            : currentLanguage === 'ja'
            ? '韓国交通カード徹底比較＆空港アクセス規則'
            : currentLanguage === 'es'
            ? 'Tarjetas de Transporte y Normas de Tránsito'
            : 'Transit Cards Comparison & Airport Rules'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {currentLanguage === 'ko'
            ? '티머니, 와우패스, 기후동행카드 차이점과 공항철도(AREX) 직통 vs 일반열차 승차 규칙을 한눈에 확인하세요.'
            : 'Compare T-Money, WOWPASS, and Climate Card, plus discover AREX Express vs All-Stop rules.'}
        </p>
      </div>

      {/* 1. TRANSIT CARD COMPARISON MATRIX */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-lg space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>
                {currentLanguage === 'ko'
                  ? '한국 대표 교통카드 3종 비교'
                  : 'Korea Transportation Cards Comparison'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {currentLanguage === 'ko'
                ? '여행 스타일에 맞는 최적의 교통카드를 선택하세요.'
                : 'Select the card that best fits your travel itinerary and payment preferences.'}
            </p>
          </div>

          {/* Card Selector Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            {transitCardGuides.map((card) => {
              const isSelected = selectedCard === card.id;
              return (
                <button
                  key={card.id}
                  id={`card-tab-${card.id}`}
                  onClick={() => setSelectedCard(card.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {card.name[currentLanguage]?.split(' ')[0] || card.name.en.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Card Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                {activeCard.tag[currentLanguage]}
              </span>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeCard.name[currentLanguage]}
              </h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-slate-500 dark:text-slate-400 text-[11px] font-semibold">
                  {currentLanguage === 'ko' ? '카드 발급 비용' : 'Issuance Cost'}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  {activeCard.price[currentLanguage]}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-slate-500 dark:text-slate-400 text-[11px] font-semibold">
                  {currentLanguage === 'ko' ? '추천 대상 여행자' : 'Best Suited For'}
                </div>
                <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {activeCard.bestFor[currentLanguage]}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-slate-500 dark:text-slate-400 text-[11px] font-semibold">
                  {currentLanguage === 'ko' ? '구매 및 환불 규정' : 'Where to Buy & Refund'}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 space-y-1">
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {currentLanguage === 'ko' ? '구매처:' : 'Buy: '}
                    </span>
                    {activeCard.whereToBuy[currentLanguage]}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {currentLanguage === 'ko' ? '환불:' : 'Refund: '}
                    </span>
                    {activeCard.refundRule[currentLanguage]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <h5 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{currentLanguage === 'ko' ? '주요 핵심 기능 & 혜택' : 'Key Features & Benefits'}</span>
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeCard.features[currentLanguage].map((feature, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Tip Box */}
            <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 text-xs text-blue-900 dark:text-blue-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>
                  {currentLanguage === 'ko'
                    ? '알아두면 유용한 팁 (Pro-tip)'
                    : 'Important Top-Up Note'}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {currentLanguage === 'ko'
                  ? '한국의 모든 지하철역 일반 교통카드 충전기는 오직 대한민국 원화(KRW) 현금만 지원합니다. 공항 환전소나 ATM에서 소액의 현금을 준비해 두시면 편리합니다.'
                  : 'Subway station recharge kiosks only accept KRW cash. Keep some small KRW banknotes handy when arriving in Korea!'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. AIRPORT TRANSIT RULES & AREX ACCORDION */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-lg space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Train className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span>
            {currentLanguage === 'ko'
              ? '공항철도 및 대중교통 이용 수칙 FAQ'
              : 'Airport Transit Rules & Transit Etiquette FAQ'}
          </span>
        </h3>

        <div className="space-y-3">
          {transitRules.map((topic) => {
            const isOpen = openTopicId === topic.id;
            return (
              <div
                key={topic.id}
                id={`transit-rule-accordion-${topic.id}`}
                className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenTopicId(isOpen ? '' : topic.id)}
                  className="w-full p-4 flex items-center justify-between bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {topic.title[currentLanguage]}
                      </div>
                      {topic.importantBadge && (
                        <span className="inline-block mt-0.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                          {topic.importantBadge[currentLanguage]}
                        </span>
                      )}
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs leading-relaxed animate-in fade-in duration-200">
                    <p className="text-slate-700 dark:text-slate-300 font-medium">
                      {topic.subtitle[currentLanguage]}
                    </p>

                    <div className="space-y-2 pt-1">
                      {topic.details[currentLanguage].map((detail, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-start gap-2 text-slate-600 dark:text-slate-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. 24/7 HELPLINE & EMERGENCY CONTACTS */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-5 sm:p-6 border border-blue-900/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {currentLanguage === 'ko' ? '외국인 관광객 24시간 안심 핫라인' : '24/7 Korea Travel Helpline'}
            </span>
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold text-white">
            {currentLanguage === 'ko'
              ? '다국어 무료 전화 안내: 1330 (한국관광통역안내)'
              : 'Korea Travel Hotline: 1330 (Free Interpretation)'}
          </h4>
          <p className="text-xs text-slate-300 max-w-2xl">
            {currentLanguage === 'ko'
              ? '영어, 중국어, 일본어, 러시아어 연중무휴 24시간 상담원이 길찾기, 통역 지원, 분실물 접수, 긴급 상황을 무료로 지원합니다.'
              : 'Available 24/7 in English, Chinese, Japanese, and Korean for free translation, navigation assistance, and emergency response.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href="tel:1330"
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg transition"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call 1330</span>
          </a>
          <div className="px-3 py-2 bg-slate-800/80 rounded-xl text-[11px] text-slate-300 border border-slate-700">
            <span className="font-semibold text-white">Police:</span> 112 ·{' '}
            <span className="font-semibold text-white">Medical/Fire:</span> 119
          </div>
        </div>
      </div>
    </div>
  );
};
