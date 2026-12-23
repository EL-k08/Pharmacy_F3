import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PatientJourney3D } from './components/PatientJourney3D';
import { InteractiveHub, InteractiveTabId } from './components/InteractiveHub';
import { DigitalDossierHub, DossierTabId } from './components/DigitalDossierHub';
import { InstallmentModal } from './components/InstallmentModal';
import { UserHealthCodeModal } from './components/UserHealthCodeModal';
import { Footer } from './components/Footer';
import { OrderSuccessPage } from './components/OrderSuccessPage';
import { ServicesSection, ServicesTabId } from './components/ServicesSection';
import { MiniCharacterProvider } from './context/MiniCharacterContext';
import { MiniCharacterToggle } from './components/MiniCharacterToggle';
import {
  AuthSession,
  PatientProfile,
  PrescriptionOrder,
  PrescriptionType,
  SecureChatMessage,
  UserRole,
} from './types/pharmacy';
import {
  ExchangeListing,
  ExchangeMessage,
  ExchangeReport,
  ExchangeRequest,
} from './types/exchange';
import {
  EXCHANGE_STORAGE_KEYS,
  INITIAL_EXCHANGE_LISTINGS,
  INITIAL_EXCHANGE_MESSAGES,
  INITIAL_EXCHANGE_REQUESTS,
  readStorage,
  writeStorage,
} from './data/exchangeData';
import { INITIAL_QUEUE_ORDERS } from './data/taftData';
import { DEFAULT_PATIENT_PROFILE, INITIAL_SECURE_MESSAGES } from './data/phase2Data';
import { 
  Layers, 
  FileText, 
  Activity, 
  Send, 
  Users, 
  Store, 
  HeartHandshake,
  Repeat,
  ArrowLeft,
} from 'lucide-react';

export default function App() {
  // Navigation View State: 'landing' | 'interactive' | 'dossier' | 'order-success' | 'services'
  const [currentView, setCurrentView] = useState<'landing' | 'interactive' | 'dossier' | 'order-success' | 'services'>('landing');
  const [lastSubmittedOrder, setLastSubmittedOrder] = useState<PrescriptionOrder | null>(null);

  // Interactive Hub sub-tab initial selector + nonce to force tab sync on repeated triggers
  const [interactiveTab, setInteractiveTab] = useState<InteractiveTabId>('dashboard');
  const [initialRxMode, setInitialRxMode] = useState<PrescriptionType>('electronic_code');
  const [navigationNonce, setNavigationNonce] = useState<number>(0);
  
  // Digital Dossier sub-tab initial selector
  const [dossierTab, setDossierTab] = useState<DossierTabId>('bmc');

  // Services Hub («امکانات جامع و مکمل») initial tab & Exchange sub-tab
  const [servicesTab, setServicesTab] = useState<ServicesTabId | null>(null);
  const [servicesExchangeSubTab, setServicesExchangeSubTab] = useState<'browse' | 'create' | 'mine' | 'messages'>('browse');
  const [servicesReturnToInteractive, setServicesReturnToInteractive] = useState<boolean>(false);

  // Dedicated Patient Numerical Health Code (Requirement 5)
  const initialPatientCode = localStorage.getItem('taft_patient_code') || '984210';

  const loadUserProfile = (code: string, phoneNumber?: string): PatientProfile => {
    try {
      const raw = localStorage.getItem(`taft_user_profile_${code}`);
      if (raw) {
        const parsed = JSON.parse(raw) as PatientProfile;
        if (parsed && parsed.patientCode === code) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    if (code === '984210') return DEFAULT_PATIENT_PROFILE;
    return {
      fullName: `کاربر #${code}`,
      nationalId: '',
      phoneNumber: phoneNumber || '',
      neighborhood: '',
      insuranceType: 'tamin',
      patientCode: code,
    };
  };

  const loadUserChats = (code: string): SecureChatMessage[] => {
    try {
      const raw = localStorage.getItem(`taft_user_chats_${code}`);
      if (raw) return JSON.parse(raw) as SecureChatMessage[];
    } catch {
      // Ignore storage errors
    }
    return code === '984210' ? INITIAL_SECURE_MESSAGES : [];
  };

  // RBAC Auth Session (Strictly held in React memory - never in localStorage)
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);

  // Patient Profile & Secure Chat Messages (isolated per patientCode)
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(() =>
    loadUserProfile(initialPatientCode)
  );
  const [chatMessages, setChatMessages] = useState<SecureChatMessage[]>(() =>
    loadUserChats(initialPatientCode)
  );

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

  // Active Order tracked in Live Stepper (scoped to active user)
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<PrescriptionOrder | null>(
    orders.find((o) => o.patientCode === initialPatientCode) || null
  );

  // Currently selected pharmacy for pharmacy console (Requirement 2)
  const [focusedPharmacyId, setFocusedPharmacyId] = useState<string>('mahmoudi');

  // Installment Modal state (Requirement 3)
  const [installmentModalOrder, setInstallmentModalOrder] = useState<PrescriptionOrder | null>(null);
  const [isInstallmentModalOpen, setIsInstallmentModalOpen] = useState<boolean>(false);

  // Return anchor ref so exiting specialized sections scrolls right back to the gateway cards
  const shouldScrollToSpecializedRef = useRef<boolean>(false);
  const returnAfterAuthRef = useRef<{
    servicesTab: ServicesTabId | null;
    exchangeSubTab: 'browse' | 'create' | 'mine' | 'messages';
  } | null>(null);

  // Medicine & Health Products Exchange Hub state (persisted locally, safely migrating legacy 'swap' entries)
  const [exchangeListings, setExchangeListings] = useState<ExchangeListing[]>(() => {
    const normalized = readStorage<Array<ExchangeListing & { exchangeType: string }>>(
      EXCHANGE_STORAGE_KEYS.listings,
      INITIAL_EXCHANGE_LISTINGS
    ).map((item) => ({
      ...item,
      exchangeType: item.exchangeType === 'donation' ? ('donation' as const) : ('symbolic' as const),
      symbolicPrice:
        item.exchangeType === 'donation'
          ? undefined
          : item.symbolicPrice || 85000,
    }));
    const existingIds = new Set(normalized.map((item) => item.id));
    const missingNewSamples = INITIAL_EXCHANGE_LISTINGS.filter(
      (item) => (item.id === 'EX-107' || item.id === 'EX-108') && !existingIds.has(item.id)
    );
    return missingNewSamples.length > 0 ? [...normalized, ...missingNewSamples] : normalized;
  });
  const [exchangeRequests, setExchangeRequests] = useState<ExchangeRequest[]>(() =>
    readStorage<Array<ExchangeRequest & { type: string }>>(
      EXCHANGE_STORAGE_KEYS.requests,
      INITIAL_EXCHANGE_REQUESTS
    ).map((req) => ({
      ...req,
      type: req.type === 'donation' ? 'donation' : 'symbolic',
    }))
  );
  const [exchangeMessages, setExchangeMessages] = useState<ExchangeMessage[]>(() =>
    readStorage<ExchangeMessage[]>(EXCHANGE_STORAGE_KEYS.messages, INITIAL_EXCHANGE_MESSAGES)
  );
  const [exchangeReports, setExchangeReports] = useState<ExchangeReport[]>(() =>
    readStorage<ExchangeReport[]>(EXCHANGE_STORAGE_KEYS.reports, [])
  );

  const successfulExchangesCount = exchangeListings.filter((l) => l.status === 'exchanged').length;

  useEffect(() => {
    writeStorage(EXCHANGE_STORAGE_KEYS.listings, exchangeListings);
  }, [exchangeListings]);

  useEffect(() => {
    writeStorage(EXCHANGE_STORAGE_KEYS.requests, exchangeRequests);
  }, [exchangeRequests]);

  useEffect(() => {
    writeStorage(EXCHANGE_STORAGE_KEYS.messages, exchangeMessages);
  }, [exchangeMessages]);

  useEffect(() => {
    writeStorage(EXCHANGE_STORAGE_KEYS.reports, exchangeReports);
  }, [exchangeReports]);

  // Cross-tab live sync for exchange messages, listings, and requests
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (!e.newValue) return;
      try {
        if (e.key === EXCHANGE_STORAGE_KEYS.messages) {
          setExchangeMessages(JSON.parse(e.newValue) as ExchangeMessage[]);
        } else if (e.key === EXCHANGE_STORAGE_KEYS.listings) {
          setExchangeListings(JSON.parse(e.newValue) as ExchangeListing[]);
        } else if (e.key === EXCHANGE_STORAGE_KEYS.requests) {
          setExchangeRequests(JSON.parse(e.newValue) as ExchangeRequest[]);
        }
      } catch {
        // Ignore malformed storage payload
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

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

  const navigateToServices = (
    tab: ServicesTabId | null = null,
    exchangeSubTab: 'browse' | 'create' | 'mine' | 'messages' = 'browse',
    fromInteractive = false
  ) => {
    if (window.location.pathname === '/order-success') {
      window.history.pushState({ view: 'services' }, '', '/');
    }
    setServicesTab(tab);
    setServicesExchangeSubTab(exchangeSubTab);
    setServicesReturnToInteractive(fromInteractive);
    setCurrentView('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateExchangeListing = (listing: ExchangeListing) => {
    setExchangeListings((prev) => [listing, ...prev]);
  };

  const handleRequestExchange = (listing: ExchangeListing, note: string) => {
    const newReq: ExchangeRequest = {
      id: `REQ-${Date.now()}`,
      listingId: listing.id,
      listingTitle: listing.title,
      listingImage: listing.images[0] || '',
      fromCode: patientCode,
      toCode: listing.ownerCode,
      type: listing.exchangeType,
      note,
      status: 'pending',
      createdAt: 'لحظاتی پیش',
    };
    setExchangeRequests((prev) => [newReq, ...prev]);
    setExchangeMessages((prev) => [
      ...prev,
      {
        id: `MSG-${Date.now()}`,
        listingId: listing.id,
        senderCode: patientCode,
        senderRole: 'requester',
        content: note,
        readByCodes: [patientCode],
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleSendExchangeMessage = (msg: ExchangeMessage) => {
    setExchangeMessages((prev) => [
      ...prev,
      {
        ...msg,
        readByCodes: msg.readByCodes?.length ? msg.readByCodes : [msg.senderCode],
      },
    ]);

    // Ensure every non-owner message creates/updates a corresponding ExchangeRequest
    // so counts and lists in «تبادل‌های من» stay accurate for both parties
    const targetListing = exchangeListings.find((l) => l.id === msg.listingId);
    if (targetListing && msg.senderCode !== targetListing.ownerCode) {
      setExchangeRequests((prev) => {
        const existingIdx = prev.findIndex(
          (r) => r.listingId === msg.listingId && r.fromCode === msg.senderCode
        );
        if (existingIdx !== -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            note: msg.content,
            createdAt: msg.timestamp || 'لحظاتی پیش',
          };
          return updated;
        }
        return [
          {
            id: `REQ-${Date.now()}`,
            listingId: targetListing.id,
            listingTitle: targetListing.title,
            listingImage: targetListing.images[0] || '',
            fromCode: msg.senderCode,
            toCode: targetListing.ownerCode,
            type: targetListing.exchangeType,
            note: msg.content,
            status: 'pending',
            createdAt: msg.timestamp || 'لحظاتی پیش',
          },
          ...prev,
        ];
      });
    }
  };

  const handleEditExchangeMessage = (msgId: string, content: string, wasFiltered: boolean) => {
    setExchangeMessages((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? { ...m, content, wasFiltered, isEdited: true }
          : m
      )
    );
  };

  const handleDeleteExchangeMessage = (msgId: string) => {
    setExchangeMessages((prev) => prev.filter((m) => m.id !== msgId));
  };

  const handleMarkExchangeMessagesRead = (listingId: string) => {
    setExchangeMessages((prev) => {
      let changed = false;
      const next = prev.map((m) => {
        if (
          m.listingId === listingId &&
          m.senderCode !== patientCode &&
          !m.readByCodes?.includes(patientCode)
        ) {
          changed = true;
          return {
            ...m,
            readByCodes: [...(m.readByCodes || []), patientCode],
          };
        }
        return m;
      });
      return changed ? next : prev;
    });
  };

  const handleConfirmExchangeStatus = (listingId: string, actor: 'owner' | 'requester') => {
    setExchangeListings((prev) =>
      prev.map((item) => {
        if (item.id !== listingId) return item;
        const ownerConfirmed = actor === 'owner' ? true : Boolean(item.ownerConfirmed);
        const requesterConfirmed = actor === 'requester' ? true : Boolean(item.requesterConfirmed);
        const reservedByCode =
          actor === 'requester' && !item.reservedByCode ? patientCode : item.reservedByCode;

        let nextStatus = item.status;
        if (item.status === 'active') {
          nextStatus = 'reserved';
        } else if (item.status === 'reserved' && (ownerConfirmed && requesterConfirmed)) {
          nextStatus = 'exchanged';
        } else if (item.status === 'reserved') {
          nextStatus = 'exchanged';
        }

        return {
          ...item,
          status: nextStatus,
          reservedByCode,
          ownerConfirmed,
          requesterConfirmed,
        };
      })
    );
  };

  const handleReportExchangeListing = (listingId: string, reason: string) => {
    const newReport: ExchangeReport = {
      id: `RPT-${Date.now()}`,
      listingId,
      reason,
      reporterCode: patientCode,
      createdAt: 'لحظاتی پیش',
    };
    setExchangeReports((prev) => [newReport, ...prev]);
    setExchangeListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, reportCount: item.reportCount + 1 } : item
      )
    );
  };

  useEffect(() => {
    if (currentView === 'landing' && shouldScrollToSpecializedRef.current) {
      shouldScrollToSpecializedRef.current = false;
      requestAnimationFrame(() => {
        const el = document.getElementById('specialized-sections');
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      });
    }
  }, [currentView]);

  const navigateToLanding = () => {
    returnAfterAuthRef.current = null;
    shouldScrollToSpecializedRef.current = true;
    if (window.location.pathname === '/order-success') {
      window.history.pushState({ view: 'landing' }, '', '/');
    }
    setCurrentView('landing');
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
        const nextCode = data.session.patientCode;
        setPatientCode(nextCode);
        localStorage.setItem('taft_patient_code', nextCode);
        setPatientProfile(loadUserProfile(nextCode, data.session.username));
        setChatMessages(loadUserChats(nextCode));
        setActiveTrackingOrder(orders.find((o) => o.patientCode === nextCode) || null);
      }
    }
  };

  return (
    <MiniCharacterProvider>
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

          {/* THREE PROMINENT GATEWAY CARDS */}
          <section id="specialized-sections" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pb-16 lg:pb-20 mb-8 sm:mb-12 scroll-mt-20">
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              
              {/* GATEWAY CARD 1: Interactive Demo Hub */}
              <div
                onClick={() => navigateToInteractive('tracking')}
                className="group cursor-pointer bg-white dark:bg-[#1f0714] rounded-[32px] p-7 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-xl hover:border-[#f72585] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-right"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] text-[11px] font-black mb-2.5">
                        {lang === 'fa' ? 'عملیات و ثبت نسخه' : 'Live Operations'}
                      </span>
                      <h4 className="text-xl font-black text-[#38040e] dark:text-white group-hover:text-[#f72585] transition-colors">
                        {lang === 'fa' ? 'مشاهده دمو تعاملی عملیاتی' : 'Interactive Operational Demo'}
                      </h4>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                      <Layers size={22} />
                    </div>
                  </div>

                  {/* Sub-items chips */}
                  <div className="flex flex-wrap gap-2 mt-4 text-[11px] font-bold">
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
                className="group cursor-pointer bg-white dark:bg-[#1f0714] rounded-[32px] p-7 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-xl hover:border-[#7209b7] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-right"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#f5efff] dark:bg-[#38040e] text-[#7209b7] dark:text-[#c77dff] text-[11px] font-black mb-2.5">
                        {lang === 'fa' ? 'مستندات استراتژیک' : 'Strategic Dossier'}
                      </span>
                      <h4 className="text-xl font-black text-[#38040e] dark:text-white group-hover:text-[#7209b7] dark:group-hover:text-[#c77dff] transition-colors">
                        {lang === 'fa' ? 'مشاهده پرونده دیجیتال و مستندات تفت' : 'Digital Dossier & Taft Documents'}
                      </h4>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#38040e] via-[#590d22] to-[#7209b7] text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                      <FileText size={22} />
                    </div>
                  </div>

                  {/* Sub-items chips */}
                  <div className="flex flex-wrap gap-2 mt-4 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      بوم مدل کسب‌وکار
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      پرسش‌های ۸گانه
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      فاز ۳ · MVP و AIDA
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5efff] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#c77dff] border border-[#e3d2ff] dark:border-[#590d22]">
                      فاز ۴ · تحویل نهایی
                    </span>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-black text-[#7209b7] dark:text-[#c77dff] flex items-center gap-1.5 group-hover:translate-x-[-4px] transition-transform">
                    <span>{lang === 'fa' ? 'ورود به پرونده دیجیتال و مستندات' : 'Enter Digital Dossier'}</span>
                    <ArrowLeft size={16} />
                  </span>
                </div>
              </div>

              {/* GATEWAY CARD 3: Comprehensive & Complementary Services (including Medicine Exchange INSIDE) */}
              <div
                onClick={() => navigateToServices(null, 'browse')}
                className="group cursor-pointer bg-white dark:bg-[#1f0714] rounded-[32px] p-7 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-xl hover:border-emerald-500 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-right"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[11px] font-black mb-2.5">
                        {lang === 'fa' ? 'خدمات رفاهی و اجتماعی' : 'Complementary Services'}
                      </span>
                      <h4 className="text-xl font-black text-[#38040e] dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {lang === 'fa' ? 'امکانات جامع و مکمل' : 'Comprehensive Services'}
                      </h4>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-[#7209b7] text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                      <HeartHandshake size={22} />
                    </div>
                  </div>

                  {/* Sub-items chips */}
                  <div className="flex flex-wrap gap-2 mt-4 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#2b091f] text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-[#590d22]">
                      پرداخت اقساطی
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#2b091f] text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-[#590d22]">
                      صندوق مهربانی
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#2b091f] text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-[#590d22]">
                      تجهیزات درمانی
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#2b091f] text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-[#590d22] flex items-center gap-1">
                      <Repeat size={12} className="text-emerald-600 dark:text-emerald-400" />
                      تبادل دارو و محصولات سلامت
                    </span>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 group-hover:translate-x-[-4px] transition-transform">
                    <span>{lang === 'fa' ? 'ورود به امکانات جامع و مکمل' : 'Enter Services Hub'}</span>
                    <ArrowLeft size={16} />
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
          onBackToHome={navigateToLanding}
          authSession={authSession}
          onLoginSuccess={(session) => {
            setAuthSession(session);
            if (session.assignedPharmacyId) {
              setFocusedPharmacyId(session.assignedPharmacyId);
            }
            if (session.patientCode) {
              const nextCode = session.patientCode;
              setPatientCode(nextCode);
              localStorage.setItem('taft_patient_code', nextCode);
              setPatientProfile(loadUserProfile(nextCode, session.username));
              setChatMessages(loadUserChats(nextCode));
              setActiveTrackingOrder(orders.find((o) => o.patientCode === nextCode) || null);
            }
            if (returnAfterAuthRef.current) {
              const target = returnAfterAuthRef.current;
              returnAfterAuthRef.current = null;
              navigateToServices(target.servicesTab, target.exchangeSubTab);
              return;
            }
            const roleTargetTab =
              session.role === 'pharmacy'
                ? 'pharmacy'
                : session.role === 'admin'
                ? 'admin'
                : 'dashboard';
            setInteractiveTab(roleTargetTab);
            setNavigationNonce((prev) => prev + 1);
          }}
          onSwitchRole={handleSwitchRole}
          onLogout={() => {
            setAuthSession(null);
            setActiveTrackingOrder(null);
          }}
          patientCode={patientCode}
          patientProfile={patientProfile}
          onUpdateProfile={(nextProf) => {
            setPatientProfile(nextProf);
            try {
              localStorage.setItem(
                `taft_user_profile_${nextProf.patientCode}`,
                JSON.stringify(nextProf)
              );
            } catch {
              // Ignore storage errors
            }
          }}
          orders={orders}
          activeTrackingOrder={
            activeTrackingOrder
              ? orders.find((o) => o.id === activeTrackingOrder.id) || activeTrackingOrder
              : null
          }
          focusedPharmacyId={focusedPharmacyId}
          chatMessages={chatMessages}
          onSendChatMessage={(msg) =>
            setChatMessages((prev) => {
              const next = [...prev, msg];
              try {
                localStorage.setItem(`taft_user_chats_${patientCode}`, JSON.stringify(next));
              } catch {
                // Ignore storage errors
              }
              return next;
            })
          }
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
          exchangeListings={exchangeListings}
          exchangeRequests={exchangeRequests}
          exchangeMessages={exchangeMessages}
          successfulExchangesCount={successfulExchangesCount}
          onOpenExchangeHub={(subTab = 'browse') => navigateToServices('exchange', subTab, true)}
          onSendExchangeMessage={handleSendExchangeMessage}
          onEditExchangeMessage={handleEditExchangeMessage}
          onDeleteExchangeMessage={handleDeleteExchangeMessage}
          onMarkExchangeMessagesRead={handleMarkExchangeMessagesRead}
          onConfirmExchangeStatus={handleConfirmExchangeStatus}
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

      {/* VIEW 3.5: COMPREHENSIVE & COMPLEMENTARY SERVICES HUB (Installment, Charity, Equipment, Exchange) */}
      {currentView === 'services' && (
        <ServicesSection
          initialTab={servicesTab}
          initialExchangeSubTab={servicesExchangeSubTab}
          onBackToHome={navigateToLanding}
          enteredFromInteractive={servicesReturnToInteractive}
          onBackToInteractive={() => {
            setServicesReturnToInteractive(false);
            navigateToInteractive('exchanges');
          }}
          exchangeListings={exchangeListings}
          exchangeRequests={exchangeRequests}
          exchangeMessages={exchangeMessages}
          currentUserCode={patientCode}
          isVerifiedAccount={Boolean(authSession)}
          onCreateExchangeListing={handleCreateExchangeListing}
          onRequestExchange={handleRequestExchange}
          onSendExchangeMessage={handleSendExchangeMessage}
          onEditExchangeMessage={handleEditExchangeMessage}
          onDeleteExchangeMessage={handleDeleteExchangeMessage}
          onMarkExchangeMessagesRead={handleMarkExchangeMessagesRead}
          onConfirmExchangeStatus={handleConfirmExchangeStatus}
          onReportExchangeListing={handleReportExchangeListing}
          onRequireAuth={(returnSubTab = 'create') => {
            returnAfterAuthRef.current = {
              servicesTab: 'exchange',
              exchangeSubTab: returnSubTab,
            };
            navigateToInteractive('dashboard');
          }}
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
      {currentView === 'landing' && (
        <Footer
          onNavigateInteractive={navigateToInteractive}
          onNavigateServices={(tab) => navigateToServices(tab)}
          onNavigateDossier={navigateToDossier}
        />
      )}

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

      {/* Persistent Global Toggle Switch for Miniature Characters */}
      <MiniCharacterToggle variant="floating" />

    </div>
    </MiniCharacterProvider>
  );
}
