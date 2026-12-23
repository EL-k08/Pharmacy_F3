import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronDown } from 'lucide-react';
import { BmcCanvas } from './BmcCanvas';
import { ProcessBoundaries } from './ProcessBoundaries';
import { QuestionsPharmacy4 } from './QuestionsPharmacy4';
import { FrictionsPharmacy4 } from './FrictionsPharmacy4';
import { ValueAndIntermediaryModule } from './ValueAndIntermediaryModule';
import { RevenueModelSection } from './RevenueModelSection';
import { CompetitorMatrixSection } from './CompetitorMatrixSection';
import { WorkflowDiagramSection } from './WorkflowDiagramSection';
import { DigitalPresenceSection } from './dossier/DigitalPresenceSection';
import { CustomerPersonaSection } from './dossier/CustomerPersonaSection';
import { AidaFunnelSection } from './dossier/AidaFunnelSection';
import { TrustSecuritySection } from './dossier/TrustSecuritySection';
import { MvpScenariosSection } from './dossier/MvpScenariosSection';
import { SeoStrategySection } from './dossier/SeoStrategySection';
import { QualityPolicySection } from './dossier/QualityPolicySection';
import { Phase4NarrativeSection } from './dossier/Phase4NarrativeSection';
import { Phase4ScenarioEvolutionSection } from './dossier/Phase4ScenarioEvolutionSection';
import { Phase4ScenarioMatrixSection } from './dossier/Phase4ScenarioMatrixSection';
import { Phase4RoadmapSection } from './dossier/Phase4RoadmapSection';
import { FUNNEL_STEPS } from '../data/taftData';
import { MiniCharacter } from './MiniCharacter';

export type DossierTabId =
  | 'bmc'
  | 'blueprint'
  | 'questions'
  | 'frictions'
  | 'funnel'
  | 'value_intermediary'
  | 'revenue'
  | 'competitors'
  | 'workflow'
  | 'digital_presence'
  | 'customer_persona'
  | 'aida_funnel'
  | 'trust_privacy'
  | 'mvp_scenarios'
  | 'seo_strategy'
  | 'qa_return_policy'
  | 'p4_narrative'
  | 'p4_evolution'
  | 'p4_matrix'
  | 'p4_roadmap';

interface DigitalDossierHubProps {
  onBackToHome: () => void;
  initialTab?: DossierTabId;
  lang: 'fa' | 'en';
}

export const DigitalDossierHub: React.FC<DigitalDossierHubProps> = ({
  onBackToHome,
  initialTab = 'bmc',
  lang,
}) => {
  const [activeSection, setActiveSection] = useState<'evidence' | 'documents'>('evidence');
  const [activeTab, setActiveTab] = useState<DossierTabId>(initialTab);
  const [activeFunnelStep, setActiveFunnelStep] = useState<number>(1);
  const currentFunnel = FUNNEL_STEPS.find((f) => f.step === activeFunnelStep) || FUNNEL_STEPS[0];

  type PhaseId = 'phase1' | 'phase2' | 'phase3' | 'phase4';

  const PHASES: {
    id: PhaseId;
    title: string;
    subtitle: string;
    tabs: { id: DossierTabId; title: string; iconClass: string }[];
  }[] = [
    {
      id: 'phase1',
      title: lang === 'fa' ? 'فاز ۱' : 'Phase 1',
      subtitle: lang === 'fa' ? 'مبانی کسب‌وکار و قیف فروش' : 'Business Core & Funnel',
      tabs: [
        {
          id: 'bmc',
          title: lang === 'fa' ? 'بوم مدل کسب‌وکار' : 'Business Model Canvas',
          iconClass: 'fa-diagram-project',
        },
        {
          id: 'blueprint',
          title: lang === 'fa' ? 'مرزبندی فرایندها' : 'Process Boundaries',
          iconClass: 'fa-network-wired',
        },
        {
          id: 'questions',
          title: lang === 'fa' ? 'پرسش‌های ۸گانه' : '8 Mature Questions',
          iconClass: 'fa-list-check',
        },
        {
          id: 'frictions',
          title: lang === 'fa' ? 'اصطکاک‌ها و واسطه' : 'Frictions Matrix',
          iconClass: 'fa-fire-flame-curved',
        },
        {
          id: 'funnel',
          title: lang === 'fa' ? 'قیف فروش ۷ مرحله‌ای' : '7-Stage Funnel',
          iconClass: 'fa-filter',
        },
      ],
    },
    {
      id: 'phase2',
      title: lang === 'fa' ? 'فاز ۲' : 'Phase 2',
      subtitle: lang === 'fa' ? 'اقتصاد پلتفرم، رقبا و گردش کار' : 'Economics, Rivals & Workflow',
      tabs: [
        {
          id: 'value_intermediary',
          title: lang === 'fa' ? 'ارزش تبادلی و زنجیره' : 'Value & Supply Chain',
          iconClass: 'fa-scale-balanced',
        },
        {
          id: 'revenue',
          title: lang === 'fa' ? 'مدل درآمدی' : 'Revenue Model',
          iconClass: 'fa-coins',
        },
        {
          id: 'competitors',
          title: lang === 'fa' ? 'ماتریس تحلیل رقبا' : 'Competitor Matrix',
          iconClass: 'fa-chart-column',
        },
        {
          id: 'workflow',
          title: lang === 'fa' ? 'گردش کار تعاملی (Workflow)' : 'Interactive Workflow',
          iconClass: 'fa-route',
        },
      ],
    },
    {
      id: 'phase3',
      title: lang === 'fa' ? 'فاز ۳' : 'Phase 3',
      subtitle: lang === 'fa' ? 'حضور دیجیتال، MVP و مزیت تکمیلی' : 'Digital Presence, MVP & QA',
      tabs: [
        {
          id: 'digital_presence',
          title: lang === 'fa' ? 'نقشه حضور دیجیتال' : 'Digital Presence Map',
          iconClass: 'fa-sitemap',
        },
        {
          id: 'customer_persona',
          title: lang === 'fa' ? 'پرسونای مشتری' : 'Customer Persona',
          iconClass: 'fa-id-card-clip',
        },
        {
          id: 'aida_funnel',
          title: lang === 'fa' ? 'شبیه‌ساز قیف بازاریابی' : 'Conversion Funnel Simulator',
          iconClass: 'fa-sliders',
        },
        {
          id: 'trust_privacy',
          title: lang === 'fa' ? 'اعتماد، امنیت و حریم خصوصی' : 'Trust & Privacy',
          iconClass: 'fa-shield-halved',
        },
        {
          id: 'mvp_scenarios',
          title: lang === 'fa' ? 'شناسنامه سناریوهای MVP' : 'MVP Scenario Catalog',
          iconClass: 'fa-clipboard-check',
        },
        {
          id: 'seo_strategy',
          title: lang === 'fa' ? 'سند راهبردی سئو' : 'SEO Strategy Blueprint',
          iconClass: 'fa-magnifying-glass-chart',
        },
        {
          id: 'qa_return_policy',
          title: lang === 'fa' ? 'سیاست‌های تضمین کیفیت' : 'Quality & Refund Policy',
          iconClass: 'fa-award',
        },
      ],
    },
    {
      id: 'phase4',
      title: lang === 'fa' ? 'فاز ۴' : 'Phase 4',
      subtitle: lang === 'fa' ? 'یکپارچه‌سازی، سنجه‌ها و تحویل نهایی' : 'Integration, Metrics & Delivery',
      tabs: [
        {
          id: 'p4_narrative',
          title: lang === 'fa' ? 'روایت مسیر توسعه' : 'Development Narrative',
          iconClass: 'fa-compass-drafting',
        },
        {
          id: 'p4_evolution',
          title: lang === 'fa' ? 'سیر تحول سناریوها' : 'Scenario Evolution',
          iconClass: 'fa-code-compare',
        },
        {
          id: 'p4_matrix',
          title: lang === 'fa' ? 'ماتریس نهایی وضعیت سناریوها' : 'Final Scenario Status Matrix',
          iconClass: 'fa-table-list',
        },
        {
          id: 'p4_roadmap',
          title: lang === 'fa' ? 'نقشه راه توسعه آتی' : 'Future Development Roadmap',
          iconClass: 'fa-road',
        },
      ],
    },
  ];

  const getPhaseForTab = (tabId: DossierTabId): PhaseId => {
    const found = PHASES.find((p) => p.tabs.some((t) => t.id === tabId));
    return found ? found.id : 'phase1';
  };

  const [expandedPhases, setExpandedPhases] = useState<Record<PhaseId, boolean>>(() => {
    const initialPhase = getPhaseForTab(initialTab);
    return {
      phase1: initialPhase === 'phase1',
      phase2: initialPhase === 'phase2',
      phase3: initialPhase === 'phase3',
      phase4: initialPhase === 'phase4',
    };
  });

  const FUNNEL_PERCENTS = ['100%', '90%', '80%', '70%', '60%', '50%', '40%'];

  const handleEnterDocuments = (targetTab?: DossierTabId) => {
    if (targetTab) {
      setActiveTab(targetTab);
      const pId = getPhaseForTab(targetTab);
      setExpandedPhases((prev) => ({ ...prev, [pId]: true }));
    }
    setActiveSection('documents');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePhase = (phaseId: PhaseId) => {
    setExpandedPhases((prev) => ({
      ...prev,
      [phaseId]: !prev[phaseId],
    }));
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-[1480px] mx-auto text-right space-y-6">
      {activeSection === 'evidence' ? (
        <>
          {/* Top Return Action */}
          <div className="flex items-center justify-end">
            <button
              onClick={onBackToHome}
              className="py-2 px-4 rounded-xl bg-white dark:bg-[#1f0714] text-xs font-black text-[#590d22] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer shadow-xs"
            >
              <ArrowRight size={14} />
              <span>{lang === 'fa' ? 'بازگشت به صفحه اصلی' : 'Home'}</span>
            </button>
          </div>

          {/* EXACT ORIGINAL FIELD EVIDENCE SECTION (Matching _______________________________________32a6eb06.png) */}
          <section className="space-y-6">
            <div className="bg-gradient-to-l from-[#fff0f6] via-[#fff7fb] to-white dark:from-[#2b091f] dark:to-[#1f0714] rounded-3xl p-6 sm:p-7 border-2 border-[#f3cde0] dark:border-[#590d22] border-r-[6px] border-r-[#f72585] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-3xl">
                <h2 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white flex items-center gap-2.5">
                  <i className="fa-solid fa-triangle-exclamation text-[#f72585] text-xl"></i>
                  <span>
                    {lang === 'fa'
                      ? 'شواهد و اسناد میدانی شکست سامانه‌های کشوری در شهرستان تفت'
                      : 'Field Evidence of National Platforms Failure in Taft'}
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed font-medium">
                  {lang === 'fa'
                    ? 'تست‌های میدانی در شهرستان تفت نشان می‌دهد پلتفرم‌های کشوری این شهر را خارج از محدوده اعلام می‌کنند:'
                    : 'Field tests across Taft county confirm national platforms mark the city as out of service area:'}
                </p>
              </div>

              <span className="shrink-0 self-start lg:self-center px-5 py-2.5 rounded-full bg-[#f72585] text-white text-xs font-black shadow-md shadow-[#f72585]/25">
                {lang === 'fa' ? 'خلأ ۱۰۰٪ رقیب مستقیم در تفت' : '100% Direct Competitor Gap'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Snapp Doctor */}
              <div className="group bg-white dark:bg-[#1f0714] rounded-3xl border border-[#e8cee2] dark:border-[#590d22] hover:border-[#f72585] hover:shadow-2xl hover:shadow-[#f72585]/15 hover:-translate-y-2 hover:scale-[1.02] hover:bg-[#fff9fc] dark:hover:bg-[#27091b] transition-all duration-300 ease-out overflow-hidden shadow-xs flex flex-col justify-between">
                <div>
                  <div className="bg-[#f8f2fa] dark:bg-[#2b091f] group-hover:bg-[#fdf0f7] dark:group-hover:bg-[#38040e] px-4 py-3.5 border-b border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-2 transition-colors duration-300">
                    <h5 className="font-black text-xs text-[#38040e] dark:text-white flex items-center gap-2">
                      <i className="fa-solid fa-mobile-screen-button text-[#7209b7] group-hover:text-[#f72585] group-hover:scale-110 transition-all duration-300"></i>
                      <span>اسنپ‌دکتر (Snapp Doctor)</span>
                    </h5>
                    <span className="px-2.5 py-1 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-black text-[10px] shrink-0 group-hover:bg-rose-600 group-hover:text-white transition-colors duration-300">
                      عدم سرویس‌دهی
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                      موقعیت تستی: تفت، خیابان دارایی، کوچه دیبا
                    </div>
                    <div className="p-3 bg-[#fff5f7] dark:bg-rose-950/40 border border-[#ffd6df] dark:border-rose-900 group-hover:border-[#f72585]/50 rounded-2xl text-[11px] text-rose-700 dark:text-rose-300 font-bold leading-relaxed flex items-center gap-2 transition-colors duration-300">
                      <i className="fa-solid fa-circle-xmark text-rose-500 shrink-0 group-hover:scale-110 transition-transform duration-300"></i>
                      <span>«آدرس انتخابی شما در محدوده سرویس‌دهی نمی‌باشد»</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#f3e5f0] dark:border-[#590d22] text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  <strong className="text-[#38040e] dark:text-white">نتیجه میدانی:</strong> هیچ داروخانه‌ای در تفت قادر به پذیرش سفارش از اسنپ‌دکتر نیست.
                </div>
              </div>

              {/* Card 2: Snapp Doctor OTC */}
              <div className="group bg-white dark:bg-[#1f0714] rounded-3xl border border-[#e8cee2] dark:border-[#590d22] hover:border-[#f72585] hover:shadow-2xl hover:shadow-[#f72585]/15 hover:-translate-y-2 hover:scale-[1.02] hover:bg-[#fff9fc] dark:hover:bg-[#27091b] transition-all duration-300 ease-out overflow-hidden shadow-xs flex flex-col justify-between">
                <div>
                  <div className="bg-[#f8f2fa] dark:bg-[#2b091f] group-hover:bg-[#fdf0f7] dark:group-hover:bg-[#38040e] px-4 py-3.5 border-b border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-2 transition-colors duration-300">
                    <h5 className="font-black text-xs text-[#38040e] dark:text-white flex items-center gap-2">
                      <i className="fa-solid fa-bag-shopping text-[#7209b7] group-hover:text-[#f72585] group-hover:scale-110 transition-all duration-300"></i>
                      <span>اسنپ‌دکتر</span>
                    </h5>
                    <span className="px-2.5 py-1 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-black text-[10px] shrink-0 group-hover:bg-rose-600 group-hover:text-white transition-colors duration-300">
                      فروشگاه صفر
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                      بخش اقلام بهداشتی و OTC تفت
                    </div>
                    <div className="p-3 bg-[#fff5f7] dark:bg-rose-950/40 border border-[#ffd6df] dark:border-rose-900 group-hover:border-[#f72585]/50 rounded-2xl text-[11px] text-rose-700 dark:text-rose-300 font-bold leading-relaxed flex items-center gap-2 transition-colors duration-300">
                      <i className="fa-solid fa-box-open text-rose-500 shrink-0 group-hover:scale-110 transition-transform duration-300"></i>
                      <span>«فروشگاهی با موقعیت انتخابی اعمال شده پیدا نشد»</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#f3e5f0] dark:border-[#590d22] text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  <strong className="text-[#38040e] dark:text-white">نتیجه میدانی:</strong> حتی اقلام بدون نسخه در دسترس شهروندان تفتی نیست.
                </div>
              </div>

              {/* Card 3: Tapsi Daroo */}
              <div className="group bg-white dark:bg-[#1f0714] rounded-3xl border border-[#e8cee2] dark:border-[#590d22] hover:border-[#f72585] hover:shadow-2xl hover:shadow-[#f72585]/15 hover:-translate-y-2 hover:scale-[1.02] hover:bg-[#fff9fc] dark:hover:bg-[#27091b] transition-all duration-300 ease-out overflow-hidden shadow-xs flex flex-col justify-between">
                <div>
                  <div className="bg-[#f8f2fa] dark:bg-[#2b091f] group-hover:bg-[#fdf0f7] dark:group-hover:bg-[#38040e] px-4 py-3.5 border-b border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-2 transition-colors duration-300">
                    <h5 className="font-black text-xs text-[#38040e] dark:text-white flex items-center gap-2">
                      <i className="fa-solid fa-car-side text-[#7209b7] group-hover:text-[#f72585] group-hover:scale-110 transition-all duration-300"></i>
                      <span>تپسی‌دارو (Tapsi Daroo)</span>
                    </h5>
                    <span className="px-2.5 py-1 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-black text-[10px] shrink-0 group-hover:bg-rose-600 group-hover:text-white transition-colors duration-300">
                      خارج از ناوگان
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                      موقعیت: یزد، تفت، بلوار شهدای پرواز
                    </div>
                    <div className="p-3 bg-[#fff5f7] dark:bg-rose-950/40 border border-[#ffd6df] dark:border-rose-900 group-hover:border-[#f72585]/50 rounded-2xl text-[11px] text-rose-700 dark:text-rose-300 font-bold leading-relaxed flex items-center gap-2 transition-colors duration-300">
                      <i className="fa-solid fa-ban text-rose-500 shrink-0 group-hover:scale-110 transition-transform duration-300"></i>
                      <span>«آدرس خارج از محدوده تحت پوشش ناوگان»</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#f3e5f0] dark:border-[#590d22] text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  <strong className="text-[#38040e] dark:text-white">نتیجه میدانی:</strong> تحویل ناوگانی تپسی در تفت پشتیبانی نمی‌شود.
                </div>
              </div>

              {/* Card 4: Postal Online Pharmacies */}
              <div className="group bg-white dark:bg-[#1f0714] rounded-3xl border border-[#e8cee2] dark:border-[#590d22] hover:border-[#f72585] hover:shadow-2xl hover:shadow-[#f72585]/15 hover:-translate-y-2 hover:scale-[1.02] hover:bg-[#fff9fc] dark:hover:bg-[#27091b] transition-all duration-300 ease-out overflow-hidden shadow-xs flex flex-col justify-between">
                <div>
                  <div className="bg-[#f8f2fa] dark:bg-[#2b091f] group-hover:bg-[#fdf0f7] dark:group-hover:bg-[#38040e] px-4 py-3.5 border-b border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-2 transition-colors duration-300">
                    <h5 className="font-black text-xs text-[#38040e] dark:text-white flex items-center gap-2">
                      <i className="fa-solid fa-globe text-[#7209b7] group-hover:text-[#f72585] group-hover:scale-110 transition-all duration-300"></i>
                      <span>داروخانه‌های آنلاین پستی</span>
                    </h5>
                    <span className="px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-black text-[10px] shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                      صرفاً پستی / پایتخت
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                      شهرهای مجاز: صرفاً تهران و کلان‌شهرها
                    </div>
                    <div className="p-3 bg-[#fffbeb] dark:bg-amber-950/40 border border-[#fde68a] dark:border-amber-900 group-hover:border-[#f72585]/50 rounded-2xl text-[11px] text-amber-800 dark:text-amber-300 font-bold leading-relaxed flex items-center gap-2 transition-colors duration-300">
                      <i className="fa-solid fa-clock-rotate-left text-amber-600 shrink-0 group-hover:scale-110 transition-transform duration-300"></i>
                      <span>«انتظار پستی ۲-۳ روزه با هزینه ارسال گزاف»</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#f3e5f0] dark:border-[#590d22] text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  <strong className="text-[#38040e] dark:text-white">نتیجه میدانی:</strong> عدم پذیرش نسخه تجویزی و تأخیر زمانی بحرانی برای بیمار.
                </div>
              </div>
            </div>
          </section>

          {/* IMMEDIATELY AFTER FIELD EVIDENCE: PROMINENT "فهرست اسناد" ENTRY */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleEnterDocuments()}
              className="py-4 px-8 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] hover:opacity-95 text-white font-black text-sm sm:text-base shadow-xl shadow-[#7209b7]/25 flex items-center gap-3 transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <i className="fa-solid fa-folder-open text-base"></i>
              <span>{lang === 'fa' ? 'فهرست اسناد' : 'Document Index'}</span>
              <ChevronLeft size={18} />
            </button>
          </div>
        </>
      ) : (
        <>
          {/* TOP BAR FOR DOCUMENT INDEX VIEW */}
          <div className="bg-white dark:bg-[#1f0714] rounded-3xl px-5 py-4 border-2 border-[#ecd3e5] dark:border-[#590d22] flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <h2 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white flex items-center gap-2.5">
              <MiniCharacter type="pharmacist" size="sm" />
              <span>{lang === 'fa' ? 'فهرست اسناد پرونده دیجیتال تفت' : 'Taft Digital Dossier Documents'}</span>
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveSection('evidence')}
                className="py-2 px-3.5 rounded-xl bg-[#fdf0f7] dark:bg-[#2b091f] text-xs font-black text-[#7209b7] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <ArrowRight size={14} />
                <span>{lang === 'fa' ? 'شواهد و اسناد میدانی' : 'Field Evidence'}</span>
              </button>

              <button
                type="button"
                onClick={onBackToHome}
                className="py-2 px-3.5 rounded-xl bg-[#faf4f8] dark:bg-[#38040e] text-xs font-black text-[#590d22] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <ArrowRight size={14} />
                <span>{lang === 'fa' ? 'صفحه اصلی' : 'Home'}</span>
              </button>
            </div>
          </div>

          {/* MOBILE COLLAPSIBLE PHASE ACCORDIONS */}
          <div className="lg:hidden space-y-2.5">
            {PHASES.map((phase) => {
              const isPhaseOpen = expandedPhases[phase.id];
              return (
                <div
                  key={phase.id}
                  className="rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] bg-white dark:bg-[#1f0714] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isPhaseOpen}
                    onClick={() => handleTogglePhase(phase.id)}
                    className={`w-full p-3 flex items-center justify-between gap-2 text-right cursor-pointer transition-colors ${
                      isPhaseOpen
                        ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                        : 'text-[#38040e] dark:text-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                      <span className="text-xs font-black whitespace-nowrap">{phase.title}</span>
                      <span className={`text-[11px] leading-snug ${isPhaseOpen ? 'text-white/85' : 'text-[#6e5564] dark:text-[#d8b4cc]'}`}>
                        {phase.subtitle}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] font-mono font-black opacity-85">({phase.tabs.length})</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${isPhaseOpen ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>

                  {isPhaseOpen && (
                    <div className="p-2.5 flex gap-2 overflow-x-auto no-scrollbar bg-[#faf4f8] dark:bg-[#250918]">
                      {phase.tabs.map((tab) => {
                        const isSelected = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 border cursor-pointer ${
                              isSelected
                                ? 'bg-[#f72585] text-white border-transparent shadow-md'
                                : 'bg-white dark:bg-[#1f0714] text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                            }`}
                          >
                            <i className={`fa-solid ${tab.iconClass}`}></i>
                            <span>{tab.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* DESKTOP SPLIT LAYOUT: IN RTL, lg:flex-row PLACES ASIDE ON THE PHYSICAL RIGHT SIDE */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:gap-5">
            {/* RIGHT-SIDE DOCUMENT NAVIGATION SIDEBAR (3 COLLAPSIBLE PHASE ACCORDIONS) */}
            <aside className="hidden lg:block w-72 xl:w-[296px] shrink-0 sticky-right-sidebar sticky top-0 self-start z-20 pt-2 text-right">
              <div className="bg-white/95 dark:bg-[#1f0714]/95 backdrop-blur-md rounded-3xl p-3.5 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-md space-y-2.5">
                <div className="px-2 pb-2 border-b border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7209b7]" />
                    <h3 className="text-xs font-black text-[#38040e] dark:text-white">
                      {lang === 'fa' ? 'فهرست اسناد' : 'Document Index'}
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold text-[#7209b7] dark:text-[#f72585]">
                    ۴ فاز تحلیلی
                  </span>
                </div>

                {PHASES.map((phase) => {
                  const isPhaseOpen = expandedPhases[phase.id];
                  const hasActiveTab = phase.tabs.some((t) => t.id === activeTab);
                  return (
                    <div
                      key={phase.id}
                      className={`rounded-2xl border transition-colors overflow-hidden ${
                        isPhaseOpen || hasActiveTab
                          ? 'border-[#7209b7]/40 bg-[#faf4f8]/80 dark:bg-[#250918]/80'
                          : 'border-[#ecd3e5] dark:border-[#590d22] bg-white dark:bg-[#190510]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isPhaseOpen}
                        onClick={() => handleTogglePhase(phase.id)}
                        className={`w-full p-3 flex items-center justify-between gap-2 text-right cursor-pointer transition-colors ${
                          isPhaseOpen
                            ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                            : hasActiveTab
                            ? 'bg-[#fdf0f7] dark:bg-[#2b091f] text-[#590d22] dark:text-white'
                            : 'text-[#38040e] dark:text-white hover:bg-[#faf4f8] dark:hover:bg-[#2b091f]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-black">{phase.title}</div>
                          <div
                            className={`text-[11px] leading-snug ${
                              isPhaseOpen ? 'text-white/85' : 'text-[#6e5564] dark:text-[#d8b4cc]'
                            }`}
                          >
                            {phase.subtitle}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-black ${
                              isPhaseOpen
                                ? 'bg-white/20 text-white'
                                : 'bg-[#fdf0f7] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#f72585]'
                            }`}
                          >
                            {phase.tabs.length}
                          </span>
                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              isPhaseOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {isPhaseOpen && (
                        <div className="p-2 space-y-1.5">
                          {phase.tabs.map((tab) => {
                            const isSelected = activeTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full p-2.5 rounded-xl text-right transition-all flex items-center justify-between border cursor-pointer group ${
                                  isSelected
                                    ? 'bg-[#f72585] text-white border-transparent shadow-sm'
                                    : 'bg-white dark:bg-[#1f0714] text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                  <div
                                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                      isSelected
                                        ? 'bg-white/20 text-white'
                                        : 'bg-[#faf4f8] dark:bg-[#250918] text-[#7209b7] dark:text-[#f72585]'
                                    }`}
                                  >
                                    <i className={`fa-solid ${tab.iconClass} text-[11px]`}></i>
                                  </div>
                                  <span className="text-[11.5px] font-black leading-snug break-words">{tab.title}</span>
                                </div>

                                <ChevronLeft
                                  size={13}
                                  className={`shrink-0 mr-1 transition-transform ${
                                    isSelected ? 'text-white' : 'text-stone-400 group-hover:translate-x-[-2px]'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>

        {/* MAIN ANALYTICAL WORKSPACE */}
        <main className="flex-1 min-w-0 animate-fade-in">
          {activeTab === 'bmc' && (
            <div className="bg-white dark:bg-[#1f0714] p-6 sm:p-8 rounded-[32px] border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-sm">
              <BmcCanvas />
            </div>
          )}

          {activeTab === 'blueprint' && <ProcessBoundaries />}
          {activeTab === 'questions' && <QuestionsPharmacy4 />}
          {activeTab === 'frictions' && <FrictionsPharmacy4 />}

          {activeTab === 'funnel' && (
            <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 shadow-sm border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-6">
              <div className="pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
                <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
                  {lang === 'fa' ? 'قیف فروش ۷ مرحله‌ای تبدیل مخاطبان تفت' : '7-Stage Sales Funnel'}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-2.5 flex flex-col items-center w-full">
                  {FUNNEL_STEPS.map((step, idx) => {
                    const isSelected = activeFunnelStep === step.step;
                    const widths = ['w-full', 'w-[93%]', 'w-[86%]', 'w-[79%]', 'w-[72%]', 'w-[65%]', 'w-[58%]'];
                    const widthClass = widths[step.step - 1] || 'w-full';
                    const percentLabel = FUNNEL_PERCENTS[idx] || `${step.percent}%`;

                    const lightStops = [
                      'linear-gradient(90deg, #fce7f3, #f3e8ff)',
                      'linear-gradient(90deg, #fbcfe8, #e9d5ff)',
                      'linear-gradient(90deg, #f9a8d4, #e9d5ff)',
                      'linear-gradient(90deg, #f9a8d4, #d8b4fe)',
                      'linear-gradient(90deg, #f9a8d4, #e9d5ff)',
                      'linear-gradient(90deg, #fbcfe8, #e9d5ff)',
                      'linear-gradient(90deg, #fce7f3, #f3e8ff)',
                    ];

                    return (
                      <div
                        key={step.step}
                        onClick={() => setActiveFunnelStep(step.step)}
                        className={`${widthClass} cursor-pointer py-3 px-4 rounded-xl font-black text-xs transition-all duration-300 flex items-center justify-between gap-2 shadow-sm border ${
                          isSelected
                            ? 'ring-4 ring-[#f72585]/30 scale-[1.03] shadow-lg text-white border-[#f72585]'
                            : 'text-[#590d22] border-[#f0cde4] hover:border-[#f72585]'
                        }`}
                        style={{
                          background: isSelected
                            ? 'linear-gradient(90deg, #f72585, #a855f7)'
                            : lightStops[idx] || lightStops[0],
                        }}
                      >
                        <span className="leading-snug">{step.title}</span>
                        <span
                          className={`text-xs font-black tabular-nums px-2.5 py-0.5 rounded-lg shrink-0 ${
                            isSelected ? 'bg-white/25 text-white' : 'bg-white/75 text-[#590d22]'
                          }`}
                        >
                          {percentLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-6 bg-[#faf3f9] dark:bg-[#2b091f]/50 p-6 rounded-3xl border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#dfc2d7] dark:border-[#590d22]">
                    <span className="px-3 py-1 rounded-full bg-[#f72585] text-white text-xs font-black">
                      {currentFunnel.badge}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white">
                    {currentFunnel.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#2b091f] dark:text-[#d8b4cc] leading-relaxed">
                    {currentFunnel.desc}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-white dark:bg-[#1f0714] p-3.5 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] text-center">
                      <span className="text-[10px] text-stone-500 font-bold block mb-1">کانال</span>
                      <strong className="text-xs font-black text-[#590d22] dark:text-white">
                        {currentFunnel.channel}
                      </strong>
                    </div>
                    <div className="bg-white dark:bg-[#1f0714] p-3.5 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] text-center">
                      <span className="text-[10px] text-stone-500 font-bold block mb-1">ارزش تفت</span>
                      <strong className="text-xs font-black text-[#f72585]">{currentFunnel.impact}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'value_intermediary' && <ValueAndIntermediaryModule />}
          {activeTab === 'revenue' && <RevenueModelSection />}
          {activeTab === 'competitors' && <CompetitorMatrixSection />}
          {activeTab === 'workflow' && <WorkflowDiagramSection />}
          {activeTab === 'digital_presence' && <DigitalPresenceSection />}
          {activeTab === 'customer_persona' && <CustomerPersonaSection />}
          {activeTab === 'aida_funnel' && <AidaFunnelSection />}
          {activeTab === 'trust_privacy' && <TrustSecuritySection />}
          {activeTab === 'mvp_scenarios' && <MvpScenariosSection />}
          {activeTab === 'seo_strategy' && <SeoStrategySection />}
          {activeTab === 'qa_return_policy' && <QualityPolicySection />}
          {activeTab === 'p4_narrative' && <Phase4NarrativeSection />}
          {activeTab === 'p4_evolution' && <Phase4ScenarioEvolutionSection />}
          {activeTab === 'p4_matrix' && <Phase4ScenarioMatrixSection />}
          {activeTab === 'p4_roadmap' && <Phase4RoadmapSection />}
        </main>
          </div>
        </>
      )}
    </div>
  );
};
