
import React, { useState, useEffect, useRef } from 'react';
import { CrmProvider, useCrm } from './context/CrmContext';
import DashboardPage from './pages/DashboardPage';
import LeadsPage from './pages/LeadsPage';
import AccountsPage from './pages/AccountsPage';
import ContactsPage from './pages/ContactsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ReportsPage from './pages/ReportsPage';
import AdminPage from './pages/AdminPage';
import MarketIntelPage from './pages/MarketIntelPage';
import CampaignsPage from './pages/CampaignsPage';
import MarketPlanningPage from './pages/MarketPlanningPage';
import TerritoryPage from './pages/TerritoryPage';
import LoginPage from './pages/LoginPage';
import { HomeIcon, UsersIcon, BuildingLibraryIcon, BriefcaseIcon, Bars3Icon, XMarkIcon, CalendarIcon, ChartBarIcon, BellIcon, Cog6ToothIcon, LightBulbIcon, PaperAirplaneIcon, ClipboardDocumentListIcon, MapPinIcon, ChevronDoubleLeftIcon, ChevronDoubleRightIcon } from './components/Icons';
import { UserRole, Notification, NotificationType, Page } from './types';
import ProfileModal from './components/ProfileModal';
import AppLogo from './components/AppLogo';
import ForcePasswordChangeModal from './components/ForcePasswordChangeModal';

const AppContent: React.FC = () => {
  const { currentUser, getNotificationsForUser, markNotificationAsRead, isReadOnly, logout, overdueContacts } = useCrm();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [initialOpenItemId, setInitialOpenItemId] = useState<string | null>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  
  const userNotifications = currentUser ? getNotificationsForUser(currentUser.id) : [];
  const unreadCount = userNotifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!currentUser) {
      return <LoginPage />;
  }
  
  const NavItem: React.FC<{pageId: Page, text: string, icon: JSX.Element, onClick: (page: Page) => void, currentPage: Page, badgeCount?: number, isCollapsed: boolean}> = ({pageId, text, icon, onClick, currentPage, badgeCount, isCollapsed}) => {
      const isActive = currentPage === pageId;
      return (
        <button
          onClick={() => onClick(pageId)}
          className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 text-left relative ${
            isActive
              ? 'bg-[var(--primary-gold)] text-[var(--background-dark)] font-semibold'
              : 'text-[var(--text-light-secondary)] hover:bg-white/10 hover:text-[var(--text-light-primary)]'
          } ${isCollapsed ? 'justify-center' : ''}`}
          title={isCollapsed ? text : undefined}
          aria-label={text}
        >
          {icon}
          <span className={`ml-3 flex-1 whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'opacity-0 sr-only' : 'opacity-100'}`}>{text}</span>
          {badgeCount && badgeCount > 0 && !isCollapsed && (
            <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
              {badgeCount}
            </span>
          )}
          {badgeCount && badgeCount > 0 && isCollapsed && (
             <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-[var(--background-dark)]"></span>
          )}
        </button>
      );
  };
  
  const NavHeader: React.FC<{children: React.ReactNode, isCollapsed: boolean}> = ({ children, isCollapsed }) => {
    if (isCollapsed) {
        return <div className="px-2 py-3"><div className="w-full h-px bg-gray-700"></div></div>;
    }
    return <h3 className="px-4 pt-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">{children}</h3>
  };

  const navLinks = {
    currentMarket: [
      { id: "dashboard", text: "Dashboard", icon: <HomeIcon /> },
      { id: "marketPlanning", text: "Market Planning", icon: <ClipboardDocumentListIcon />, badgeCount: overdueContacts.length },
      { id: "leads", text: "Leads", icon: <BriefcaseIcon /> },
      { id: "sources", text: "Sources", icon: <BuildingLibraryIcon /> },
      { id: "contacts", text: "Contacts", icon: <UsersIcon /> },
      { id: "activities", text: "Activities", icon: <CalendarIcon /> },
      { id: "territory", text: "Territory", icon: <MapPinIcon /> },
      { id: "campaigns", text: "Campaigns", icon: <PaperAirplaneIcon /> },
      { id: "reports", text: "Reports", icon: <ChartBarIcon /> },
    ],
    marketIntel: [
        { id: "marketIntel", text: "Analysis", icon: <LightBulbIcon /> },
    ],
    admin: [
        { id: "admin", text: "Admin", icon: <Cog6ToothIcon /> },
    ],
  };

  const handleNavClick = (page: Page, itemId: string | null = null) => {
      setCurrentPage(page);
      setInitialOpenItemId(itemId);
      if (isSidebarOpen) {
          setIsSidebarOpen(false);
      }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.relatedItemId) return;

    markNotificationAsRead(notification.id, true);
    setIsNotificationsOpen(false);
    
    setInitialOpenItemId(notification.relatedItemId);

    switch (notification.type) {
        case NotificationType.NewLeadAssigned:
        case NotificationType.LeadMention:
            setCurrentPage('leads');
            break;
        case NotificationType.NewTaskAssigned:
        case NotificationType.OverdueTask:
            setCurrentPage('activities');
            break;
        default:
            setInitialOpenItemId(null); // If no match, clear it
            break;
    }
  };
  
  const handleNavigateToProfile = (page: 'sources' | 'contacts', itemId: string) => {
    setCurrentPage(page);
    setInitialOpenItemId(itemId);
  };

  const NavContent = ({ isCollapsed, onToggleCollapse }: { isCollapsed: boolean, onToggleCollapse: () => void; }) => (
      <>
        <div className={`transition-all duration-300 ${isCollapsed ? 'p-2' : 'p-4'}`}>
            <AppLogo 
                containerClassName="flex justify-center"
                size="small"
                textClassName={isCollapsed ? 'hidden' : 'text-white'}
            />
        </div>
        <nav className="flex-1 px-2 space-y-1 overflow-y-auto">
          <NavHeader isCollapsed={isCollapsed}>Current Market</NavHeader>
          {navLinks.currentMarket.map(link => (
              <NavItem key={link.id} pageId={link.id as Page} text={link.text} icon={link.icon} onClick={() => handleNavClick(link.id as Page)} currentPage={currentPage} badgeCount={link.badgeCount} isCollapsed={isCollapsed} />
          ))}
          
          <NavHeader isCollapsed={isCollapsed}>Market Intelligence</NavHeader>
          {navLinks.marketIntel.map(link => (
              <NavItem key={link.id} pageId={link.id as Page} text={link.text} icon={link.icon} onClick={() => handleNavClick(link.id as Page)} currentPage={currentPage} isCollapsed={isCollapsed} />
          ))}
          
          {currentUser.role === UserRole.Admin && (
              <>
                <NavHeader isCollapsed={isCollapsed}>Admin</NavHeader>
                {navLinks.admin.map(link => (
                    <NavItem key={link.id} pageId={link.id as Page} text={link.text} icon={link.icon} onClick={() => handleNavClick(link.id as Page)} currentPage={currentPage} isCollapsed={isCollapsed} />
                ))}
              </>
          )}
        </nav>
        <div className="mt-auto p-2 no-print">
            <button 
              onClick={onToggleCollapse} 
              className="w-full flex justify-center items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 text-[var(--text-light-secondary)] hover:bg-white/10 hover:text-[var(--text-light-primary)]"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <ChevronDoubleRightIcon /> : <ChevronDoubleLeftIcon />}
            </button>
        </div>
      </>
    );
  
  const NotificationsPopover: React.FC<{ notifications: Notification[], onNotificationClick: (notification: Notification) => void }> = ({ notifications, onNotificationClick }) => {
    return (
        <div ref={notificationsRef} className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-20 border">
            <div className="p-3 flex justify-between items-center border-b">
                <h4 className="font-semibold text-gray-800">Notifications</h4>
                {unreadCount > 0 && <button onClick={() => notifications.forEach(n => markNotificationAsRead(n.id, true))} className="text-xs text-[var(--primary-blue)] hover:underline">Mark all as read</button>}
            </div>
            <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                    <p className="text-sm text-gray-500 p-4">No new notifications.</p>
                ) : (
                    notifications.map(n => (
                        <button 
                            key={n.id} 
                            onClick={() => onNotificationClick(n)}
                            disabled={!n.relatedItemId}
                            className={`w-full text-left p-3 border-b hover:bg-gray-50 disabled:cursor-not-allowed disabled:hover:bg-transparent ${!n.isRead ? 'bg-cyan-500/10' : ''}`}
                        >
                            <p className="text-xs text-gray-500">{n.type}</p>
                            <p className="text-sm text-gray-800">{n.message}</p>
                            <div className="flex justify-between items-center mt-1">
                                <p className="text-xs text-gray-400">{new Date(n.timestamp).toLocaleString()}</p>
                                {!n.isRead && 
                                    <span 
                                        onClick={(e) => { e.stopPropagation(); markNotificationAsRead(n.id, true); }} 
                                        className="text-xs text-[var(--primary-blue)] hover:underline cursor-pointer"
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); markNotificationAsRead(n.id, true); } }}
                                    >
                                        Mark as read
                                    </span>
                                }
                            </div>
                        </button>
                    ))
                )}
            </div>
        </div>
    );
  };
  
  const Header = () => {
      const getTitle = () => {
          const pageTitle = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);
          if (pageTitle === 'Sources') return 'Referral Sources';
          if (pageTitle === 'MarketIntel') return 'Market Analysis';
          if (pageTitle === 'MarketPlanning') return 'Market Planning';
          return pageTitle;
      }
      
      return (
          <header className="bg-white shadow-sm p-4 flex items-center justify-between no-print">
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="lg:hidden text-gray-500 hover:text-gray-700"
                    >
                        {isSidebarOpen ? <XMarkIcon /> : <Bars3Icon />}
                    </button>
                    <AppLogo 
                        size="small" 
                        textClassName="text-[var(--text-dark)] hidden sm:block" 
                        tagline="Decoding Patterns, Empowering Decisions"
                        taglineClassName="text-xs text-gray-500 -mt-1 hidden sm:block"
                    />
                </div>
                
                <h2 className="text-xl font-semibold text-gray-800 hidden sm:block">
                    {getTitle()}
                </h2>
                
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <button onClick={() => setIsNotificationsOpen(prev => !prev)} className="text-gray-500 hover:text-gray-700">
                           <BellIcon />
                           {unreadCount > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">{unreadCount}</span>}
                        </button>
                        {isNotificationsOpen && <NotificationsPopover notifications={userNotifications} onNotificationClick={handleNotificationClick} />}
                    </div>
                    <div className="relative">
                        <button onClick={() => setIsProfileModalOpen(true)} className="flex items-center space-x-2">
                            <span className="text-gray-600 hidden sm:inline">{currentUser.name}</span>
                            <img className="h-9 w-9 rounded-full" src={currentUser.avatarUrl} alt="User" />
                        </button>
                    </div>
                </div>
            </header>
      );
  }
  
  const clearInitialOpenItemId = () => setInitialOpenItemId(null);

  const renderPage = () => {
    const pageProps = { isReadOnly };
    const navProps = {
        initialOpenItemId,
        onClearInitialOpenItemId: clearInitialOpenItemId
    };
    switch (currentPage) {
      case 'dashboard': return <DashboardPage {...pageProps} setCurrentPage={handleNavClick} />;
      case 'marketPlanning': return <MarketPlanningPage {...pageProps} />;
      case 'leads': return <LeadsPage {...pageProps} {...navProps} onNavigate={handleNavigateToProfile} />;
      case 'sources': return <AccountsPage {...pageProps} {...navProps} />;
      case 'contacts': return <ContactsPage {...pageProps} {...navProps} />;
      case 'activities': return <ActivitiesPage {...pageProps} {...navProps} />;
      case 'territory': return <TerritoryPage {...pageProps} />;
      case 'campaigns': return <CampaignsPage {...pageProps} />;
      case 'reports': return <ReportsPage />;
      case 'marketIntel': return <MarketIntelPage />;
      case 'admin': return currentUser.role === UserRole.Admin ? <AdminPage /> : <DashboardPage {...pageProps} setCurrentPage={handleNavClick} />;
      default: return <DashboardPage {...pageProps} setCurrentPage={handleNavClick} />;
    }
  };

  return (
    <>
      <div className="flex h-screen bg-[var(--background-light)]">
        {/* Mobile overlay */}
        <div className={`fixed inset-0 z-30 transition-opacity bg-black bg-opacity-50 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`} onClick={() => setIsSidebarOpen(false)}></div>
        
        {/* Mobile Sidebar (off-canvas) */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[var(--background-dark)] text-white flex flex-col transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:hidden no-print`}>
          <NavContent isCollapsed={false} onToggleCollapse={() => {}} />
        </aside>

        {/* Desktop Sidebar (collapsible) */}
        <aside className={`hidden lg:flex flex-col bg-[var(--background-dark)] text-white no-print transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}>
           <NavContent isCollapsed={isSidebarCollapsed} onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
        </aside>
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[var(--background-light)] p-4 sm:p-6 lg:p-8">
            {renderPage()}
          </main>
        </div>
      </div>
      <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
    </>
  );
};

const AuthGate: React.FC = () => {
    const { currentUser } = useCrm();
    if (!currentUser) {
        return <LoginPage />;
    }
    if (currentUser.forcePasswordChange) {
        return <ForcePasswordChangeModal user={currentUser} />;
    }
    return <AppContent />;
};

const App: React.FC = () => (
    <CrmProvider>
        <AuthGate />
    </CrmProvider>
);

export default App;
