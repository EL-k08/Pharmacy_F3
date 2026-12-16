import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PatientJourney3D } from './components/PatientJourney3D';
import { InteractiveHub, InteractiveTabId } from './components/InteractiveHub';
import { DigitalDossierHub, DossierTabId } from './components/DigitalDossierHub';
import { InstallmentModal } from './components/InstallmentModal';
import { UserHealthCodeModal } from './components/UserHealthCodeModal';
import { Footer } from './components/Footer';
import { OrderSuccessPage } from './components/OrderSuccessPage';
import {
  AuthSession,
  PatientProfile,
  PrescriptionOrder,
  PrescriptionType,
  SecureChatMessage,
  UserRole,
} from './types/pharmacy';
import { INITIAL_QUEUE_ORDERS } from './data/taftData';
import { DEFAULT_PATIENT_PROFILE, INITIAL_SECURE_MESSAGES } from './data/phase2Data';
import { 
  Layers, 
  FileText, 
  Activity, 
  Send, 
  Users, 
  Store, 
  Calculator, 
  CheckCircle2, 
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function App() {
  // Navigation View State: 'landing' | 'interactive' | 'dossier' | 'order-success'
  const [currentView, setCurrentView] = useState<'landing' | 'interactive' | 'dossier' | 'order-success'>('landing');
  const [lastSubmittedOrder, setLastSubmittedOrder] = useState<PrescriptionOrder | null>(null);

  // Interactive Hub sub-tab initial selector + nonce to force tab sync on repeated triggers
  const [interactiveTab, setInteractiveTab] = useState<InteractiveTabId>('dashboard');
  const [initialRxMode, setInitialRxMode] = useState<PrescriptionType>('electronic_code');
  const [navigationNonce, setNavigationNonce] = useState<number>(0);
  
  // Digital Dossier sub-tab initial selector
  const [dossierTab, setDossierTab] = useState<DossierTabId>('bmc');

  // RBAC Auth Session (Strictly held in React memory - never in localStorage)
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);

  // Patient Profile & Secure Chat Messages
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(DEFAULT_PATIENT_PROFILE);
  const [chatMessages, setChatMessages] = useState<SecureChatMessage[]>(INITIAL_SECURE_MESSAGES);

  // Dark Mode State (Requirement 4)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('taft_theme') === 'dark';
  });

  // Language State (Requirement 4)
  const [lang, setLang] = useState<'fa' | 'en'>(() => {
    return (localStorage.getItem('taft_lang') as 'fa' | 'en') || 'fa';
  });

  // Dedicated Patient Numerical Health Code (Requirement 5)
  const [patientCode, setPatientCode] = useState<string>(() => {
    return localStorage.getItem('taft_patient_code') || '984210';
  });
  const [isCodeModalOpen, setIsCodeModalOpen] = useState<boolean>(false);

  // Global Orders List
  const [orders, setOrders] = useState<PrescriptionOrder[]>(() => {
    const saved = localStorage.getItem('taft_orders');
    return saved ? JSON.parse(saved) : INITIAL_QUEUE_ORDERS;
  });

  // Active Order tracked in Live Stepper (Requirement 1)
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<PrescriptionOrder | null>(
    orders[0] || null
  );

  // Currently selected pharmacy for pharmacy console (Requirement 2)
  const [focusedPharmacyId, setFocusedPharmacyId] = useState<string>('mahmoudi');

  // Installment Modal state (Requirement 3)
  const [installmentModalOrder, setInstallmentModalOrder] = useState<PrescriptionOrder | null>(null);
  const [isInstallmentModalOpen, setIsInstallmentModalOpen] = useState<boolean>(false);

  // Sync Dark Mode class with root HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('taft_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('taft_theme', 'light');
    }
  }, [isDarkMode]);

  // Sync Language
  useEffect(() => {
    localStorage.setItem('taft_lang', lang);
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Save orders to localStorage on change
  useEffect(() => {
    localStorage.setItem('taft_orders', JSON.stringify(orders));
  }, [orders]);

  // Existing codes across all orders to ensure uniqueness (Requirement 5)
  const existingCodes = orders.map(o => o.patientCode);

  const handleSavePatientCode = (newCode: string): boolean => {
    setPatientCode(newCode);
    localStorage.setItem('taft_patient_code', newCode);
    return true;
  };

  // Sync browser back/forward navigation with /order-success route
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/order-success' && (lastSubmittedOrder || activeTrackingOrder)) {
        setCurrentView('order-success');
      } else if (currentView === 'order-success') {
        setCurrentView('interactive');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentView, lastSubmittedOrder, activeTrackingOrder]);

  // When patient creates a new prescription or online order, navigate to dedicated /order-success page
  const handleOrderCreated = (newOrder: PrescriptionOrder, triggerInstallmentModal = false) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrder(newOrder);
    setLastSubmittedOrder(newOrder);
    setFocusedPharmacyId(newOrder.pharmacyId); // Faithful pharmacy focus (Requirement 2)
    setCurrentView('order-success');
    if (window.location.pathname !== '/order-success') {
      window.history.pushState({ view: 'order-success', orderId: newOrder.id }, '', '/order-success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (triggerInstallmentModal) {
      setInstallmentModalOrder(newOrder);
      setIsInstallmentModalOpen(true);
    }
  };

  // Open Installment Modal for a specific order (Requirement 3)
  const handleOpenInstallmentForOrder = (order: PrescriptionOrder) => {
    setInstallmentModalOrder(order);
    setIsInstallmentModalOpen(true);
  };

  // Update order status from Pharmacist panel or simulation (blocked in admin view-only mode)
  const handleUpdateOrderStatus = (orderId: string, newStepIndex: number) => {
    if (authSession?.role === 'admin') {
      return;
    }

    const statusMap: Record<number, PrescriptionOrder['status']> = {
      0: 'registered',
      1: 'doctor_review',
      2: 'inventory_check',
      3: 'packing',
      4: 'invoice_ready',
      5: 'ready_for_pickup',
      6: 'delivered',
    };

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const updated: PrescriptionOrder = {
            ...ord,
            currentStepIndex: newStepIndex,
            status: statusMap[newStepIndex] || ord.status,
          };
          if (activeTrackingOrder?.id === orderId) {
            setActiveTrackingOrder(updated);
          }
          return updated;
        }
        return ord;
      })
    );
  };

  // Confirm installment from modal
  const handleConfirmInstallment = (
    orderId: string,
    installmentDetails: {
      months: number;
      monthlyAmount: number;
      downPayment: number;
      totalPayable: number;
    }
  ) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            installmentMonths: installmentDetails.months,
            monthlyInstallment: installmentDetails.monthlyAmount,
            isInstallmentApproved: true,
            currentStepIndex: 3, // Advances to packing
            status: 'packing',
          };
        }
        return ord;
      })
    );
  };

  // Navigation handlers
  const navigateToInteractive = (
    tab: InteractiveTabId = 'dashboard',
    rxMode: PrescriptionType = 'electronic_code'
  ) => {
    if (window.location.pathname === '/order-success') {
      window.history.pushState({ view: 'interactive' }, '', '/');
    }
    setInitialRxMode(rxMode);
    setInteractiveTab(tab);
    setNavigationNonce((prev) => prev + 1);
    setCurrentView('interactive');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToDossier = (tab: DossierTabId = 'bmc') => {
    if (window.location.pathname === '/order-success') {
      window.history.pushState({ view: 'dossier' }, '', '/');
    }
    setDossierTab(tab);
    setCurrentView('dossier');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToLanding = () => {
    if (window.location.pathname === '/order-success') {
      window.history.pushState({ view: 'landing' }, '', '/');
    }
    setCurrentView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch active user/role via authenticated server endpoint
  const handleSwitchRole = async (role: UserRole, pharmacyId?: string) => {
    if (!authSession?.token) return;
    const res = await fetch('/api/auth/switch-role', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authSession.token}`,
      },
      body: JSON.stringify({ role, pharmacyId }),
    });
    const data = await res.json();
    if (res.ok && data.success && data.session) {
      setAuthSession(data.session);
      const roleTargetTab =
        data.session.role === 'pharmacy'
          ? 'pharmacy'
          : data.session.role === 'admin'
          ? 'admin'
          : 'dashboard';
      setInteractiveTab(roleTargetTab);
      setNavigationNonce((prev) => prev + 1);
      if (data.session.assignedPharmacyId) {
        setFocusedPharmacyId(data.session.assignedPharmacyId);
      }
      if (data.session.patientCode) {
        setPatientCode(data.session.patientCode);
        setPatientProfile((prev) => ({ ...prev, patientCode: data.session.patientCode }));
      }
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-[#14030d] text-[#f7eef7]' : 'bg-[#FCF9F5] text-[#2b091f]'} selection:bg-[#f72585] selection:text-white transition-colors duration-300`}>
      
      {/* 1. Header rendered ONLY on Landing Page (hidden on internal routes: interactive / dossier) */}
      {currentView === 'landing' && (
        <Header
          currentView={currentView}
          onNavigate={(view) => {
            setCurrentView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartQuickPrescription={() => navigateToInteractive('prescription')}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          lang={lang}
          onToggleLang={() => setLang(lang === 'fa' ? 'en' : 'fa')}
          patientCode={patientCode}
          onOpenCodeModal={() => setIsCodeModalOpen(true)}
        />
      )}

      {/* VIEW 1: LANDING PAGE */}
      {currentView === 'landing' && (
        <div className="animate-fade-in space-y-12 pb-16">
          
          {/* Hero Section */}
          <Hero
            onStartPrescription={() => navigateToInteractive('prescription', 'electronic_code')}
            onOpenOcrTest={() => navigateToInteractive('prescription', 'paper_image')}
            onOpenPharmacyQueue={() => navigateToInteractive('pharmacy')}
            lang={lang}
          />

          {/* TWO PROMINENT GATEWAY CARDS */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
            <div className="text-center max-w-3xl mx-auto mb-9 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-[#38040e] dark:text-white">
                {lang === 'fa' ? (
                  <>
                    انتخاب مسیر ورود به <span className="text-[#f72585]">بخش‌های تخصصی</span>
                  </>
                ) : (
                  'Choose Your Specialized Destination'
                )}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* GATEWAY CARD 1: Interactive Demo Hub */}
              <div
                onClick={() => navigateToInteractive('tracking')}
                className="group cursor-pointer bg-white dark:bg-[#1f0714] rounded-[32px] p-7 sm:p-9 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-xl hover:border-[#f72585] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-right"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] text-[11px] font-black mb-2.5">
                        {lang === 'fa' ? 'عملیات و ثبت نسخه' : 'Live Operations'}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-black text-[#38040e] dark:text-white group-hover:text-[#f72585] transition-colors">
                        {lang === 'fa' ? 'مشاهده دمو تعاملی عملیاتی' : 'Interactive Operational Demo'}
                      </h4>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                      <Layers size={22} />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed font-medium">
                    {lang === 'fa' 
                      ? 'ورود به کارتابل اجرایی داروخانه و بیمار؛ پایش زنده نوبت بدون صف، ثبت هوشمند نسخه با هوش مصنوعی OCR، صف سفارشات بر اساس کد عددی، پنل مدیریت داروخانه‌های تفت، و سرویس تسهیلات اقساطی.'
                      : 'Live queue-free tracking, OCR prescription upload, anonymous queue table, pharmacy multi-store console, and loan simulator.'}
                  </p>

                  {/* Sub-items chips */}
                  <div className="flex flex-wrap gap-2 mt-5 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#2b091f] text-[#590d22] dark:text-[#f7eef7] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-1">
                      <Activity size={12} className="text-[#f72585]" />
                      پایش زنده بدون صف
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#2b091f] text-[#590d22] dark:text-[#f7eef7] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-1">
                      <Send size={12} className="text-[#7209b7]" />
                      ثبت نسخه و OCR
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#2b091f] text-[#590d22] dark:text-[#f7eef7] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-1">
                      <Users size={12} className="text-[#590d22]" />
                      صف سفارشات
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#2b091f] text-[#590d22] dark:text-[#f7eef7] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-1">
                      <Store size={12} className="text-[#f72585]" />
                      پنل داروخانه‌ها
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#2b091f] text-[#590d22] dark:text-[#f7eef7] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-1">
                      <Calculator size={12} className="text-[#7209b7]" />
                      اقساط سلامت
                    </span>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-black text-[#f72585] flex items-center gap-1.5 group-hover:translate-x-[-4px] transition-transform">
                    <span>{lang === 'fa' ? 'ورود به کارتابل دمو تعاملی' : 'Enter Interactive Demo'}</span>
                    <ArrowLeft size={16} />
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                </div>
              </div>

              {/* GATEWAY CARD 2: Digital Dossier Hub */}
              <div
                onClick={() => navigateToDossier('bmc')}
                className="group cursor-pointer bg-white dark:bg-[#1f0714] rounded-[32px] p-7 sm:p-9 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-xl hover:border-[#7209b7] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-right"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#f5efff] dark:bg-[#38040e] text-[#7209b7] dark:text-[#c77dff] text-[11px] font-black mb-2.5">
                        {lang === 'fa' ? 'مستندات استراتژیک' : 'Strategic Dossier'}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-black text-[#38040e] dark:text-white group-hover:text-[#7209b7] dark:group-hover:text-[#c77dff] transition-colors">
                        {lang === 'fa' ? 'مشاهده پرونده دیجیتال و مستندات تفت' : 'Digital Dossier & Taft Documents'}
                      </h4>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#38040e] via-[#590d22] to-[#7209b7] text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                      <FileText size={22} />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed font-medium">
                    {lang === 'fa' 
                      ? 'دسترسی به پرونده تحلیلی و شواهد میدانی تفت؛ بوم مدل کسب‌وکار (BMC دقیقاً مطابق طرح تصویری)، پرسش‌های ۸گانه ایده بالغ (طرح Pharmacy4)، اصطکاک‌ها و کارکردهای واسطه، قیف فروش ۷ مرحله‌ای، و ادله شکست رقبای کشوری.'
                      : 'Business Model Canvas (BMC), 8 questions from Pharmacy4, friction matrix, 7-stage conversion funnel, and field proof of competitor failure in Taft.'}
                  </p>

                  {/* Sub-items chips */}
                  <div className="flex flex-wrap gap-2 mt-5 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      بوم مدل کسب‌وکار (BMC)
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      پرسش‌های ۸گانه ایده بالغ
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      اصطکاک‌های مدل سنتی
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      قیف فروش ۷ مرحله‌ای
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      ادله شکست رقبای کشوری
                    </span>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-black text-[#7209b7] dark:text-[#c77dff] flex items-center gap-1.5 group-hover:translate-x-[-4px] transition-transform">
                    <span>{lang === 'fa' ? 'ورود به پرونده دیجیتال و مستندات' : 'Enter Digital Dossier'}</span>
                    <ArrowLeft size={16} />
                  </span>
                  <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                    ۵ بخش تحلیلی
                  </span>
                </div>
              </div>

            </div>
          </section>

          {/* 6-Step Patient Journey Showcase */}
          <PatientJourney3D lang={lang} />

        </div>
      )}

      {/* VIEW 2: DEDICATED INTERACTIVE HUB (Protected by RBAC DemoLogin) */}
      {currentView === 'interactive' && (
        <InteractiveHub
          onBackToHome={() => {
            setCurrentView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          authSession={authSession}
          onLoginSuccess={(session) => {
            setAuthSession(session);
            const roleTargetTab =
              session.role === 'pharmacy'
                ? 'pharmacy'
                : session.role === 'admin'
                ? 'admin'
                : 'dashboard';
            setInteractiveTab(roleTargetTab);
            setNavigationNonce((prev) => prev + 1);
            if (session.assignedPharmacyId) {
              setFocusedPharmacyId(session.assignedPharmacyId);
            }
            if (session.patientCode) {
              setPatientCode(session.patientCode);
              setPatientProfile((prev) => ({ ...prev, patientCode: session.patientCode! }));
            }
          }}
          onSwitchRole={handleSwitchRole}
          onLogout={() => {
            setAuthSession(null);
          }}
          patientCode={patientCode}
          patientProfile={patientProfile}
          onUpdateProfile={(nextProf) => setPatientProfile(nextProf)}
          orders={orders}
          activeTrackingOrder={
            activeTrackingOrder
              ? orders.find((o) => o.id === activeTrackingOrder.id) || activeTrackingOrder
              : null
          }
          focusedPharmacyId={focusedPharmacyId}
          chatMessages={chatMessages}
          onSendChatMessage={(msg) => setChatMessages((prev) => [...prev, msg])}
          onOrderCreated={handleOrderCreated}
          onOpenInstallmentForOrder={handleOpenInstallmentForOrder}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onSelectOrderToTrack={(order) => {
            setActiveTrackingOrder(order);
          }}
          initialTab={interactiveTab}
          initialRxMode={initialRxMode}
          navigationNonce={navigationNonce}
          lang={lang}
        />
      )}

      {/* VIEW 3: DEDICATED DIGITAL DOSSIER HUB (Requirement 8 & 9: BMC, 8 Questions, Frictions, Funnel, Evidence) */}
      {currentView === 'dossier' && (
        <DigitalDossierHub
          onBackToHome={navigateToLanding}
          initialTab={dossierTab}
          lang={lang}
        />
      )}

      {/* VIEW 4: DEDICATED ORDER SUCCESS ROUTE (/order-success) */}
      {currentView === 'order-success' && (lastSubmittedOrder || activeTrackingOrder) && (
        <OrderSuccessPage
          order={(lastSubmittedOrder || activeTrackingOrder)!}
          onGoToTracking={() => navigateToInteractive('tracking')}
          onOpenInstallment={handleOpenInstallmentForOrder}
          onStartNewOrder={() => {
            const ord = lastSubmittedOrder || activeTrackingOrder;
            navigateToInteractive(ord?.type === 'direct_purchase' ? 'estimator' : 'prescription');
          }}
          onBackToHome={navigateToLanding}
        />
      )}

      {/* Footer rendered ONLY on Landing Page */}
      {currentView === 'landing' && <Footer />}

      <UserHealthCodeModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
        currentCode={patientCode}
        onSaveCode={handleSavePatientCode}
        existingCodes={existingCodes}
        orders={orders}
        onTrackOrder={async (order) => {
          setActiveTrackingOrder(order);
          if (authSession && authSession.role !== 'patient') {
            await handleSwitchRole('patient');
          }
          navigateToInteractive('tracking');
        }}
        lang={lang}
      />

      {/* MODAL 2: Financial Installment & Simulated Payment Gateway (Requirement 3) */}
      <InstallmentModal
        isOpen={isInstallmentModalOpen}
        onClose={() => setIsInstallmentModalOpen(false)}
        order={installmentModalOrder}
        onConfirmInstallment={handleConfirmInstallment}
      />

    </div>
  );
}
