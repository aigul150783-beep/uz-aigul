import { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import {
  COURSE_IDENTITY,
  VALUE_PILLARS,
  AUDIENCE_GROUPS,
  COURSE_MODULES,
  GRADUATING_SKILLS,
  BUSINESS_ROADMAP,
  PROMO_COPIES,
  REELS_SCRIPTS,
  MOTIVATIONAL_MESSAGES,
  LEARNING_FORMATS,
  FORMAT_COMPARISON,
  type ReelsScript,
} from './data/courseConcept';
import { ResilientImage } from './components/ResilientImage';
import { PricingCalculator } from './components/PricingCalculator';
import { EnrollmentModal, type EnrollmentFormat } from './components/EnrollmentModal';
import { UzChatWidget } from './components/UzChatWidget';
import { downloadConceptFile } from './utils/exportConcept';

type ModuleTrackFilter = 'all' | 'embroidery' | 'crochet' | 'business';
type ReelsFilter = 'all' | ReelsScript['category'];
type FormatViewFilter = 'all' | 'online' | 'offline';

export default function App() {
  const [selectedAudienceId, setSelectedAudienceId] = useState<string>(AUDIENCE_GROUPS[0].id);
  const [moduleFilter, setModuleFilter] = useState<ModuleTrackFilter>('all');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-3': true,
    'mod-4': true,
    'mod-7': true,
  });
  const [formatView, setFormatView] = useState<FormatViewFilter>('all');
  const [activePromoId, setActivePromoId] = useState<string>(PROMO_COPIES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [reelsFilter, setReelsFilter] = useState<ReelsFilter>('all');
  const [spotlightQuoteIdx, setSpotlightQuoteIdx] = useState<number>(0);
  const [isEnrollOpen, setIsEnrollOpen] = useState<boolean>(false);
  const [enrollDefaultFormat, setEnrollDefaultFormat] = useState<EnrollmentFormat>('online');

  const openEnrollWithFormat = (fmt: EnrollmentFormat) => {
    setEnrollDefaultFormat(fmt);
    setIsEnrollOpen(true);
  };

  const selectedAudience =
    AUDIENCE_GROUPS.find((g) => g.id === selectedAudienceId) ?? AUDIENCE_GROUPS[0];

  const filteredModules =
    moduleFilter === 'all'
      ? COURSE_MODULES
      : COURSE_MODULES.filter((m) => m.track === moduleFilter);

  const filteredReels =
    reelsFilter === 'all'
      ? REELS_SCRIPTS
      : REELS_SCRIPTS.filter((r) => r.category === reelsFilter);

  const activePromo = PROMO_COPIES.find((p) => p.id === activePromoId) ?? PROMO_COPIES[0];

  const toggleModule = (id: string) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    }
  };

  const formatReelsCopy = (script: ReelsScript) =>
    `#${script.id}. ${script.title} (${script.duration})\nХук (0–3 сек): ${script.hook}\nВизуал: ${script.visual}\nҮн / Текст: ${script.voiceover}\nЧакырык (CTA): ${script.cta}`;

  const spotlightQuote = MOTIVATIONAL_MESSAGES[spotlightQuoteIdx];

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FBF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-serif text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            Уз аял
          </a>

          <nav
            aria-label="Негизги навигация"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#mission"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Миссия
            </a>
            <a
              href="#audience"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Аудитория
            </a>
            <a
              href="#program"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Программа
            </a>
            <a
              href="#formats"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Форматтар
            </a>
            <a
              href="#marketing"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reels &amp; Жарнама
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openEnrollWithFormat('online')}
              className="rounded-lg bg-[#8C2D2D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#732222] whitespace-nowrap shrink-0"
            >
              Курска жазылуу
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Уз аял · Заманбап кол өнөрчүлүк концепциясы
                </p>
                <h1
                  className="mt-4 font-serif font-semibold tracking-tight text-[#1C1917]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                    lineHeight: 1.08,
                    textWrap: 'balance',
                  }}
                >
                  {COURSE_IDENTITY.mainSlogan}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#57534E]">
                  {COURSE_IDENTITY.subSlogan} Кыргыздын керме жана шибеге саймасын, салттуу
                  оймо-чиймелерин, заманбап крючок өнөрүн жана кол эмгегинен киреше табууну
                  бириктирген толук билим берүү мектеби.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#program"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1C1917] px-5 py-3 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#292524] whitespace-nowrap shrink-0"
                >
                  Программаны көрүү
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={downloadConceptFile}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#8C2D2D] hover:text-[#8C2D2D] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Концепцияны жүктөп алуу
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src="/src/assets/images/hero_uz_ayal_atelier_1796274640836.jpg"
                alt="Эне менен кыз жарык студияда кыргыздын салттуу керме саймасын сайып, заманбап баштык токуп отурушат"
                aspectClass="aspect-[16/10] lg:h-full"
                className="h-full"
              />
            </div>
          </div>

          {/* 4-column summary strip below Hero split */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#E5DEC9] border-y border-[#E5DEC9] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            <div className="py-5 sm:px-6 first:sm:pl-0">
              <p className="font-mono text-xs tabular-nums text-[#8C2D2D]">07 МОДУЛЬ</p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                Системалуу окуу
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                Ар бир модулдан кийин колдо кармала турган даяр буюм
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-xs tabular-nums text-[#8C2D2D]">13+ ЖАШТАН</p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                Чек арасыз чөйрө
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                Кыздар, энелер, чоң энелер — бардык куракка тең мүмкүнчүлүк
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-xs tabular-nums text-[#8C2D2D]">ЭТНО + МОДЕРН</p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                Керме, шибеге, крючок
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                Салттуу оймо-чийме менен заманбап стилдин гармониясы
              </p>
            </div>
            <div className="py-5 sm:px-6 last:sm:pr-0">
              <p className="font-mono text-xs tabular-nums text-[#8C2D2D]">ЖЕКЕ БРЕНД</p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                Өнөрдөн кирешеге
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                Баа коюу, таңгактоо, онлайн сатуу жана алгачкы буйрутма
              </p>
            </div>
          </div>
        </section>

        {/* 2. Mission, Philosophy & Values */}
        <section id="mission" className="border-t border-[#E5DEC9] bg-[#F3EFE6]/60 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Миссия жана философия · Жан дүйнө баяны
                </p>
                <h2
                  className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Кол өнөрчүлүк — жөн гана ийне кармоо эмес, аялдын өзүн табуу жолу
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#44403C]">
                  {COURSE_IDENTITY.mission}
                </p>

                {/* Emotional belief triad */}
                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {COURSE_IDENTITY.beliefFormula.map((belief) => (
                    <div
                      key={belief}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-4"
                    >
                      <p className="font-serif text-lg font-semibold text-[#8C2D2D]">
                        «{belief}»
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <ResilientImage
                  src="/src/assets/images/heritage_generations_hands_1796274642113.jpg"
                  alt="Улуу муундагы чебер апа менен жаш кыздын колундагы илмек жана жип"
                  caption="Муундар аралык байланыш — сөзсүз айтылчу мээримдин жана жандуу мурастын тили."
                />
              </div>
            </div>

            {/* 6 Core Values */}
            <div className="mt-14 border-t border-[#E5DEC9] pt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  Курстун алты баалуулугу
                </h3>
                <p className="text-xs text-[#57534E]">
                  Жаш куракка бөлбөгөн, ар бир аялды сыйлаган билим чөйрөсү
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {VALUE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-6"
                  >
                    <p className="font-mono text-xs tabular-nums text-[#8C2D2D]">
                      {pillar.number}.
                    </p>
                    <h4 className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Target Audience Personal Addresses */}
        <section id="audience" className="border-t border-[#E5DEC9] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8C2D2D]">
                Максаттуу аудиторияга жеке кайрылуу
              </p>
              <h2
                className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Ар бир аял өз курагында, өз ыргагында жаратууга укуктуу
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Өзүңүзгө жакын топту тандап, «Уз аял» мектебинин сизге арналган жеке кайрылуусун
                окуп көрүңүз.
              </p>
            </div>

            {/* Interactive Segmented Audience Selector */}
            <div
              role="tablist"
              aria-label="Аудитория топтору"
              className="mt-8 flex flex-wrap gap-2 rounded-xl border border-[#E5DEC9] bg-[#F3EFE6] p-1.5"
            >
              {AUDIENCE_GROUPS.map((group) => {
                const isSelected = group.id === selectedAudienceId;
                return (
                  <button
                    key={group.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedAudienceId(group.id)}
                    className={`rounded-lg px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:bg-white/60 hover:text-[#1C1917]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            {/* Selected Personal Letter */}
            <div
              role="tabpanel"
              className="mt-6 rounded-xl border border-[#E5DEC9] bg-white p-6 md:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-xs text-[#8C2D2D] font-medium">
                    {selectedAudience.label} · Жеке кайрылуу
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">
                    {selectedAudience.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">{selectedAudience.subtitle}</p>

                  <div className="mt-6 space-y-4 border-t border-[#EFEAE0] pt-6 text-base leading-relaxed text-[#292524]">
                    <p className="font-serif text-xl italic text-[#1C1917]">
                      {selectedAudience.greeting}
                    </p>
                    {selectedAudience.letter.map((para, index) => (
                      <p key={index}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-6 lg:col-span-5">
                  <div>
                    <p className="text-xs font-medium text-[#8C2D2D]">
                      Бул курстан сиз эмне аласыз?
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {selectedAudience.whatYouGain.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#44403C]"
                        >
                          <span className="font-mono text-xs tabular-nums text-[#8C2D2D] mt-0.5">
                            0{i + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-[#E5DEC9] pt-5">
                    <p className="text-xs text-[#57534E]">Сиздин ишеним сөзүңүз:</p>
                    <p className="mt-1.5 font-serif text-xl font-semibold italic text-[#1C1917]">
                      «{selectedAudience.affirmation}»
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Curriculum Modules & Graduating Skills */}
        <section id="program" className="border-t border-[#E5DEC9] bg-[#F3EFE6]/50 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Окуу программасы · 7 практикалык модуль
                </p>
                <h2
                  className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Алгачкы илмектен жеке брендге чейинки так жол
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#E5DEC9] bg-white p-1">
                {(
                  [
                    { id: 'all', label: 'Бардык модулдар' },
                    { id: 'embroidery', label: 'Сайма & Оймо' },
                    { id: 'crochet', label: 'Крючок & Стиль' },
                    { id: 'business', label: 'Бренд & Киреше' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModuleFilter(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      moduleFilter === tab.id
                        ? 'bg-[#8C2D2D] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Modules List */}
            <div className="mt-10 space-y-5">
              {filteredModules.map((mod) => {
                const isExpanded = Boolean(expandedModules[mod.id]);
                return (
                  <article
                    key={mod.id}
                    className="rounded-xl border border-[#E5DEC9] bg-white transition-colors"
                  >
                    <div className="p-6 md:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                            <span className="font-mono font-medium tabular-nums text-[#8C2D2D]">
                              Модуль {mod.number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{mod.trackLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{mod.duration}</span>
                          </div>
                          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917]">
                            {mod.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                            {mod.summary}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleModule(mod.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#8C2D2D] hover:text-[#8C2D2D] whitespace-nowrap shrink-0"
                        >
                          {isExpanded ? (
                            <>
                              Жыйноо
                              <ChevronUp className="h-4 w-4" aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              Сабактар &amp; Жыйынтык
                              <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </div>

                      {/* Practical Outcome Strip always visible */}
                      <div className="mt-5 rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-3.5">
                        <p className="text-xs font-medium text-[#8C2D2D]">
                          Практикалык жыйынтык:
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#1C1917]">
                          {mod.practicalOutcome}
                        </p>
                      </div>

                      {isExpanded && (
                        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#EFEAE0] pt-6 lg:grid-cols-12">
                          <div className={mod.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
                            <p className="text-xs font-medium text-[#57534E]">
                              Модулдун ичиндеги негизги темалар:
                            </p>
                            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {mod.topics.map((topic, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292524]"
                                >
                                  <span className="font-mono text-xs tabular-nums text-[#8C2D2D] mt-0.5">
                                    —
                                  </span>
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {mod.image && (
                            <div className="lg:col-span-5">
                              <ResilientImage
                                src={mod.image}
                                alt={mod.title}
                                caption={mod.imageCaption}
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Graduating Skills */}
            <div className="mt-16 border-t border-[#E5DEC9] pt-14">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Бүтүрүүчүнүн портреты
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">
                  Курс бүткөндө катышуучу кандай жөндөмдөргө ээ болот?
                </h3>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {GRADUATING_SKILLS.map((skill) => (
                  <div
                    key={skill.number}
                    className="rounded-xl border border-[#E5DEC9] bg-white p-5"
                  >
                    <p className="font-mono text-xs tabular-nums text-[#8C2D2D]">
                      {skill.number}.
                    </p>
                    <h4 className="mt-2 font-serif text-lg font-semibold text-[#1C1917]">
                      {skill.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4.5. Online & Offline Learning Formats */}
        <section id="formats" className="border-t border-[#E5DEC9] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Окуу форматтары · Сизге ыңгайлуу ыргак
                </p>
                <h2
                  className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Онлайн жана Офлайн окутуу форматтары
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  Кайсы шаарда же өлкөдө болбоңуз, өзүңүздүн жашоо ыргагыңызга туура келген
                  форматты тандай аласыз. Эки формат тең бирдей сапаттагы жыйынтыкка жеткирет.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#F3EFE6] p-1">
                {(
                  [
                    { id: 'all', label: 'Салыштыруу' },
                    { id: 'online', label: 'Онлайн' },
                    { id: 'offline', label: 'Офлайн' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFormatView(tab.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      formatView === tab.id
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Online & Offline Format Cards */}
            <div
              className={`mt-10 grid grid-cols-1 gap-8 ${
                formatView === 'all' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
              }`}
            >
              {LEARNING_FORMATS.filter(
                (fmt) => formatView === 'all' || fmt.id === formatView
              ).map((fmt) => (
                <article
                  key={fmt.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E5DEC9] bg-white p-6 md:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                      <span className="font-mono font-medium tabular-nums text-[#8C2D2D]">
                        {fmt.number} · {fmt.label}
                      </span>
                      <span className="font-mono tabular-nums">{fmt.duration}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                      {fmt.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {fmt.subtitle}
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#EFEAE0] py-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-medium text-[#8C2D2D]">График</dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#1C1917]">
                          {fmt.schedule}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#8C2D2D]">Тайпа курамы</dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#1C1917]">
                          {fmt.groupSize}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <p className="text-xs font-medium text-[#57534E]">Кимдер үчүн ыңгайлуу?</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292524]">
                        {fmt.bestFor}
                      </p>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs font-medium text-[#57534E]">Форматтын өзгөчөлүктөрү:</p>
                      <ul className="mt-3 space-y-2.5">
                        {fmt.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292524]"
                          >
                            <span className="font-mono text-xs tabular-nums text-[#8C2D2D] mt-0.5">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] p-4">
                      <p className="text-xs font-medium text-[#8C2D2D]">
                        Курстун ичине эмнелер кирет:
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {fmt.included.map((inc, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#44403C]"
                          >
                            <span className="font-mono tabular-nums text-[#8C2D2D]">·</span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {fmt.location && (
                      <div className="mt-6 rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-medium text-[#1C1917]">
                            <MapPin className="h-4 w-4 text-[#8C2D2D] shrink-0" aria-hidden="true" />
                            <span>Дареги: {fmt.location.address}</span>
                          </div>
                          <a
                            href={fmt.location.mapLinkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#8C2D2D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            Чоң картада ачуу
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>

                        <div className="mt-3 overflow-hidden rounded-lg border border-[#E5DEC9] bg-[#EFEAE0]">
                          <iframe
                            title={`Офлайн студиянын картасы — ${fmt.location.address}`}
                            src={fmt.location.embedUrl}
                            loading="lazy"
                            className="h-60 w-full border-0"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[#EFEAE0] pt-5">
                    <p className="text-xs text-[#57534E]">
                      Жыйынтык:{' '}
                      <span className="font-medium text-[#1C1917]">{fmt.outcome}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => openEnrollWithFormat(fmt.id)}
                      className={`mt-4 w-full rounded-lg px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                        fmt.id === 'offline'
                          ? 'bg-[#8C2D2D] text-white hover:bg-[#732222]'
                          : 'bg-[#1C1917] text-[#FBF9F5] hover:bg-[#292524]'
                      }`}
                    >
                      {fmt.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Format Comparison Table */}
            {formatView === 'all' && (
              <div className="mt-12 overflow-x-auto rounded-xl border border-[#E5DEC9] bg-white">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E5DEC9] bg-[#F3EFE6]/70">
                      <th className="px-6 py-4 text-xs font-semibold text-[#1C1917]">
                        Салыштыруу багыты
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-[#1C1917]">
                        Онлайн формат
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-[#8C2D2D]">
                        Офлайн формат
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0] text-sm">
                    {FORMAT_COMPARISON.map((row) => (
                      <tr key={row.criterion}>
                        <td className="px-6 py-4 font-medium text-[#1C1917]">
                          {row.criterion}
                        </td>
                        <td className="px-6 py-4 text-[#57534E]">{row.online}</td>
                        <td className="px-6 py-4 text-[#57534E]">{row.offline}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Intergenerational Family Format Callout */}
            <div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-[#E5DEC9] bg-[#F3EFE6]/70 p-6 md:flex-row md:items-center md:p-8">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Биргелешкен сунуш · Онлайн жана Офлайнда бар
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1C1917]">
                  «Эне жана кыз» — Муундар көпүрөсү жуптук форматы
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Эне менен кыз же чоң эне менен небере бир дасторкондо отуруп бирге үйрөнүүсү —
                  курстун эң жүрөккө жеткен баалуулугу. Жуптук катышууга атайын жеңилдик жана
                  кош белектик «Уз кутучасы» каралган.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEnrollWithFormat('family')}
                className="rounded-lg border border-[#1C1917] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#FBF9F5] whitespace-nowrap shrink-0"
              >
                Жуптук форматка жазылуу
              </button>
            </div>
          </div>
        </section>

        {/* 5. Simple Business Roadmap & Interactive Pricing Calculator */}
        <section id="business" className="border-t border-[#E5DEC9] bg-[#F3EFE6]/40 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8C2D2D]">
                Кол өнөрчүлүктү киреше булагына айландыруу
              </p>
              <h2
                className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Жөнөкөй бизнес-багыт жана эмгекти туура баалоо
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Өнөрдү эски хобби эмес, өзүн-өзү каржылаган заманбап чакан ишкердикке айландыруу
                үчүн татаал бизнес-план шарт эмес. Болгону ушул 5 кадамды ырааттуу аткаруу жетиштүү.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              {/* 5 Business Steps */}
              <div className="space-y-4 lg:col-span-6">
                {BUSINESS_ROADMAP.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-xl border border-[#E5DEC9] bg-white p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm font-medium tabular-nums text-[#8C2D2D]">
                        {step.number}.
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                      {step.description}
                    </p>
                    <p className="mt-3 border-t border-[#EFEAE0] pt-3 text-xs font-medium text-[#1C1917]">
                      Алгачкы кадам: <span className="font-normal text-[#57534E]">{step.actionTip}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Pricing Calculator */}
              <div className="lg:col-span-6 lg:sticky lg:top-24">
                <PricingCalculator />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Promotional Copy & 10 Reels Scripts Studio */}
        <section id="marketing" className="border-t border-[#E5DEC9] bg-[#F3EFE6]/60 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Part A: Ready Promotional Copy */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#8C2D2D]">
                  Жарнамалык тексттер топтому
                </p>
                <h2
                  className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Курсту жарыялоого даяр чакыруу тексттери
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  Сайт, Instagram же WhatsApp жамааттары үчүн даярдалган жүрөккө жеткен тексттер.
                  Каалаган каналды тандап, бир басуу менен көчүрүп алыңыз.
                </p>

                <div className="mt-6 flex flex-col gap-2">
                  {PROMO_COPIES.map((promo) => (
                    <button
                      key={promo.id}
                      type="button"
                      onClick={() => setActivePromoId(promo.id)}
                      className={`rounded-lg border px-4 py-3 text-left text-xs font-medium transition-colors ${
                        activePromoId === promo.id
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                          : 'border-[#E5DEC9] bg-white text-[#1C1917] hover:border-[#8C2D2D]'
                      }`}
                    >
                      {promo.channel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-[#E5DEC9] bg-white p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE0] pb-4">
                    <div>
                      <p className="text-xs text-[#8C2D2D]">{activePromo.channel}</p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
                        {activePromo.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `promo-${activePromo.id}`,
                          `${activePromo.title}\n\n${activePromo.body}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#8C2D2D] hover:text-[#8C2D2D] whitespace-nowrap shrink-0"
                    >
                      {copiedId === `promo-${activePromo.id}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8C2D2D]" aria-hidden="true" />
                          Көчүрүлдү
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Текстти көчүрүү
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[#292524]">
                    {activePromo.body}
                  </div>
                </div>
              </div>
            </div>

            {/* Part B: 10 Instagram & TikTok Reels Scripts */}
            <div className="mt-20 border-t border-[#E5DEC9] pt-16">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#8C2D2D]">
                    Instagram &amp; TikTok контент планы
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">
                    10 кызыктуу Reels сценарийи
                  </h3>
                  <p className="mt-2 text-sm text-[#57534E]">
                    Ар бир сценарий көрүүчүнүн көңүлүн алгачкы 3 секундда буруп, курстун баалуулугун
                    эстетикалык жана эмоционалдуу жеткирет.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#E5DEC9] bg-white p-1">
                  {(
                    [
                      { id: 'all', label: 'Баары (10)' },
                      { id: 'motivation', label: 'Мотивация' },
                      { id: 'craft', label: 'Процесс & Стиль' },
                      { id: 'heritage', label: 'Мурас & Оймо' },
                      { id: 'business', label: 'Бизнес & Натыйжа' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setReelsFilter(f.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        reelsFilter === f.id
                          ? 'bg-[#8C2D2D] text-white'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredReels.map((script) => (
                  <article
                    key={script.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E5DEC9] bg-white p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#57534E]">
                            <span className="font-mono font-medium tabular-nums text-[#8C2D2D]">
                              Reels #{script.id.toString().padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{script.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{script.duration}</span>
                          </div>
                          <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                            {script.title}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(`reel-${script.id}`, formatReelsCopy(script))}
                          aria-label={`Reels ${script.id} сценарийин көчүрүү`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] px-2.5 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#8C2D2D] hover:text-[#8C2D2D] whitespace-nowrap shrink-0"
                        >
                          {copiedId === `reel-${script.id}` ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#8C2D2D]" aria-hidden="true" />
                              Көчүрүлдү
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Көчүрүү
                            </>
                          )}
                        </button>
                      </div>

                      <dl className="mt-4 space-y-3 border-t border-[#EFEAE0] pt-4 text-sm">
                        <div>
                          <dt className="text-xs font-medium text-[#8C2D2D]">
                            Хук (0–3 секунд):
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#1C1917]">«{script.hook}»</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#57534E]">
                            Визуал (Кадрда эмне көрүнөт):
                          </dt>
                          <dd className="mt-0.5 leading-relaxed text-[#44403C]">{script.visual}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#57534E]">
                            Үн коштоо / Экран тексти:
                          </dt>
                          <dd className="mt-0.5 leading-relaxed text-[#44403C]">
                            {script.voiceover}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-4 border-t border-[#EFEAE0] pt-3">
                      <p className="text-xs text-[#57534E]">
                        Чакырык (CTA):{' '}
                        <span className="font-medium text-[#1C1917]">{script.cta}</span>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Heartfelt Motivational Messages */}
        <section id="motivation" className="border-t border-[#E5DEC9] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-[#E5DEC9] bg-[#1C1917] p-8 text-[#FBF9F5] md:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#E5DEC9]">
                  Аялдардын жүрөгүнө жеткен сөздөр · {spotlightQuote.theme}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSpotlightQuoteIdx(
                        (i) => (i - 1 + MOTIVATIONAL_MESSAGES.length) % MOTIVATIONAL_MESSAGES.length
                      )
                    }
                    aria-label="Мурунку мотивациялык сөз"
                    className="rounded-lg border border-[#FBF9F5]/20 p-2 text-[#FBF9F5] transition-colors hover:bg-[#FBF9F5]/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs tabular-nums text-[#E5DEC9]">
                    {spotlightQuoteIdx + 1} / {MOTIVATIONAL_MESSAGES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSpotlightQuoteIdx((i) => (i + 1) % MOTIVATIONAL_MESSAGES.length)
                    }
                    aria-label="Кийинки мотивациялык сөз"
                    className="rounded-lg border border-[#FBF9F5]/20 p-2 text-[#FBF9F5] transition-colors hover:bg-[#FBF9F5]/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <blockquote className="mt-6 max-w-4xl font-serif text-2xl font-medium italic leading-snug text-[#FBF9F5] sm:text-4xl">
                «{spotlightQuote.quote}»
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FBF9F5]/15 pt-5">
                <p className="text-sm font-medium text-[#E5DEC9]">{spotlightQuote.note}</p>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `quote-${spotlightQuote.id}`,
                      `«${spotlightQuote.quote}» — Уз аял`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBF9F5]/25 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#FBF9F5]/10 whitespace-nowrap shrink-0"
                >
                  {copiedId === `quote-${spotlightQuote.id}` ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Көчүрүлдү
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Сөздү көчүрүү
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Full Collection of Motivational Messages */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MOTIVATIONAL_MESSAGES.map((msg, idx) => (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setSpotlightQuoteIdx(idx)}
                  className={`rounded-xl border p-5 text-left transition-colors ${
                    idx === spotlightQuoteIdx
                      ? 'border-[#8C2D2D] bg-[#F3EFE6]'
                      : 'border-[#E5DEC9] bg-white hover:border-[#8C2D2D]/50'
                  }`}
                >
                  <p className="text-xs font-medium text-[#8C2D2D]">{msg.theme}</p>
                  <p className="mt-2 font-serif text-base leading-snug text-[#1C1917]">
                    «{msg.quote}»
                  </p>
                  <p className="mt-3 text-xs text-[#57534E]">{msg.note}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E5DEC9] bg-[#F3EFE6]/60 py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-serif text-2xl font-bold text-[#1C1917]">Уз аял</p>
            <p className="mt-1 font-serif text-sm italic text-[#57534E]">
              «{COURSE_IDENTITY.mainSlogan}»
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#57534E]">
            <a href="#mission" className="hover:text-[#1C1917]">
              Миссия
            </a>
            <a href="#audience" className="hover:text-[#1C1917]">
              Аудитория
            </a>
            <a href="#program" className="hover:text-[#1C1917]">
              Программа
            </a>
            <a href="#formats" className="hover:text-[#1C1917]">
              Форматтар
            </a>
            <a href="#business" className="hover:text-[#1C1917]">
              Бизнес-багыт
            </a>
            <button
              type="button"
              onClick={downloadConceptFile}
              className="inline-flex items-center gap-1.5 text-[#8C2D2D] hover:underline underline-offset-4"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Толук концепция (.txt)
            </button>
          </div>
        </div>
      </footer>

      <EnrollmentModal
        isOpen={isEnrollOpen}
        defaultFormat={enrollDefaultFormat}
        onClose={() => setIsEnrollOpen(false)}
      />
      <UzChatWidget />
    </div>
  );
}
