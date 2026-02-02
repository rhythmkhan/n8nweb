import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ScrollProvider } from './components/ScrollContext';
import { AuthProvider, useAuth } from './components/AuthContext';
import HomePage from './pages/HomePage';
import CoursePage from './pages/CoursePage';
import BundlesPage from './pages/BundlesPage';
import CertificationPage from './pages/CertificationPage';
import FeaturesPage from './pages/FeaturesPage';
import IntegrationsPage from './pages/IntegrationsPage';
import EnterprisePage from './pages/EnterprisePage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import HostingPage from './pages/HostingPage';
import TutorialsPage from './pages/TutorialsPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import OverviewPage from './pages/OverviewPage';
import ModulesPage from './pages/ModulesPage';
import PricingPage from './pages/PricingPage';
import TemplatesPage from './pages/TemplatesPage';
import DashboardPage from './pages/DashboardPage';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import BookDemoPage from './pages/BookDemoPage';
import HelpPage from './pages/HelpPage';
import CommunityPage from './pages/CommunityPage';
import ConsultationPage from './pages/ConsultationPage';
import StatusPage from './pages/StatusPage';
import DhakaPage from './pages/DhakaPage';
import ChittagongPage from './pages/ChittagongPage';
import SylhetPage from './pages/SylhetPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import BlogListPage from './pages/admin/BlogListPage';
import AdminTest from './pages/admin/AdminTest';
import UserManagementPage from './pages/admin/UserManagementPage';
import DatabaseAdminPage from './pages/admin/DatabaseAdminPage';
import BlogEditorPage from './pages/admin/BlogEditorPage';
import MediaLibraryPage from './pages/admin/MediaLibraryPage';
import SiteSettingsPage from './pages/admin/SiteSettingsPage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import ActivityLogsPage from './pages/admin/ActivityLogsPage';
import BackupPage from './pages/admin/BackupPage';
import SEOToolsPage from './pages/admin/SEOToolsPage';
import EmailManagerPage from './pages/admin/EmailManagerPage';
import SecurityPage from './pages/admin/SecurityPage';
import PerformancePage from './pages/admin/PerformancePage';
import ThemeCustomizerPage from './pages/admin/ThemeCustomizerPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import WorkflowLibraryPage from './pages/WorkflowLibraryPage';
import NewPricingPage from './pages/NewPricingPage';
import PaymentPage from './pages/PaymentPage';
import LiveClassPage from './pages/LiveClassPage';
import HelpCenter from './components/AIChatbot';
import WorkflowPlaygroundPage from './pages/WorkflowPlaygroundPage';
import GamificationDashboard from './pages/GamificationDashboard';
import SocialLearningPage from './pages/SocialLearningPage';
import BusinessDashboardPage from './pages/admin/BusinessDashboardPage';
import ReferralProgramPage from './pages/ReferralProgramPage';
import APITestingPlayground from './pages/APITestingPlayground';
import CourseCreatorPage from './pages/CourseCreatorPage';
import CodePlayground from './pages/CodePlayground';
import TeamWorkspacePage from './pages/TeamWorkspacePage';
import MarketplacePage from './pages/MarketplacePage';
import JobBoardPage from './pages/JobBoardPage';
import WhiteLabelPage from './pages/WhiteLabelPage';
import { blogPosts } from './data/blogPosts';



const logoUrl = new URL('./logo.png', import.meta.url).href;

const SessionLoader: React.FC = () => (
  <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-white">
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(60% 45% at 50% 0%, rgba(106, 70, 255, 0.12), transparent 70%), radial-gradient(40% 40% at 90% 20%, rgba(44, 184, 232, 0.14), transparent 65%), radial-gradient(50% 50% at 10% 80%, rgba(243, 192, 74, 0.12), transparent 70%)'
      }}
      aria-hidden="true"
    />
    <div
      className="absolute -top-24 left-6 h-64 w-64 rounded-full bg-accent-violet/15 blur-3xl animate-gentle-bounce"
      style={{ animationDelay: '0.1s' }}
      aria-hidden="true"
    />
    <div
      className="absolute bottom-[-120px] right-[-60px] h-72 w-72 rounded-full bg-accent-cyan/15 blur-3xl animate-gentle-bounce"
      style={{ animationDelay: '0.7s' }}
      aria-hidden="true"
    />
    <div
      className="absolute top-[30%] right-[18%] h-40 w-40 rounded-full bg-accent-amber/20 blur-2xl animate-gentle-bounce"
      style={{ animationDelay: '0.4s' }}
      aria-hidden="true"
    />
    <motion.div
      className="relative z-10 w-[92vw] max-w-[420px] rounded-[28px] border border-border bg-white/85 p-6 text-center shadow-soft backdrop-blur"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-sm">
        <img src={logoUrl} alt="The N8N BD logo" className="h-8 w-8 object-contain" />
      </div>
      <div className="mt-5 flex items-center justify-center">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-border" />
          <div
            className="absolute inset-0 rounded-full border-2 border-accent-violet/70 border-t-transparent animate-spin"
            style={{ animationDuration: '1.2s' }}
          />
          <div
            className="absolute inset-2 rounded-full border-2 border-accent-cyan/60 border-b-transparent animate-spin"
            style={{ animationDuration: '2s', animationDirection: 'reverse' }}
          />
          <div className="absolute inset-5 rounded-full bg-accent-violet/20 blur-md animate-pulse" />
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '2.6s' }}>
            <span
              className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-coral"
              style={{ boxShadow: '0 0 10px rgba(255, 77, 109, 0.6)' }}
            />
          </div>
        </div>
      </div>
      <div className="mt-5">
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">
          Checking session
        </div>
        <div className="mt-2 text-lg font-semibold text-text-primary">Preparing your workspace</div>
        <p className="mt-2 text-sm text-text-secondary">Verifying access and syncing your preferences.</p>
      </div>
      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <motion.div
          className="h-full w-2/3 rounded-full bg-gradient-to-r from-accent-violet via-accent-cyan to-accent-coral"
          initial={{ x: '-60%' }}
          animate={{ x: ['-60%', '60%'] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-secondary">
        <span className="inline-flex h-2 w-2 rounded-full bg-accent-violet animate-pulse" />
        <span
          className="inline-flex h-2 w-2 rounded-full bg-accent-cyan animate-pulse"
          style={{ animationDelay: '0.2s' }}
        />
        <span
          className="inline-flex h-2 w-2 rounded-full bg-accent-coral animate-pulse"
          style={{ animationDelay: '0.4s' }}
        />
        <span>Secure handshake in progress</span>
      </div>
    </motion.div>
  </div>
);

const RootRoute: React.FC = () => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const allowRoot = Boolean((location.state as { allowRoot?: boolean } | null)?.allowRoot);

  if (loading) {
    return <SessionLoader />;
  }

  if (user) {
    if (allowRoot) {
      return <HomePage />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <HomePage />;
};

const META_DESCRIPTIONS: Record<string, string> = {
  '/':
    'Step-by-step Bangla lessons on n8n, ready workflow templates, and hands-on projects built for Bangladesh. Learn workflow automation by doing, build a portfolio, and deploy real automations for study, freelancing, or business.',
  '/n8n-hosting-bangladesh':
    'Managed n8n hosting in Bangladesh with BDT pricing, Bangla support, WhatsApp updates, and low-latency regions.',
  '/n8n-tutorial-bangla':
    'Bangla n8n tutorials for Bangladesh teams with BDT pricing, WhatsApp updates, and practical workflows.',
  '/n8n-automation-consultation':
    'Automation consultation in Bangladesh with process audits, BDT pricing, and Bangla support over WhatsApp.',
  '/n8n-workflow-templates':
    'Bangladesh-ready n8n workflow templates with Bangla support, BDT packs, and local use cases.',
  ...blogPosts.reduce((acc, post) => {
    acc[post.path] = post.metaDescription;
    return acc;
  }, {} as Record<string, string>)
};

const DEFAULT_DESCRIPTION =
  'The N8N BD helps Bangladesh teams launch automation fast with templates, tutorials, hosting, and consulting.';

const AppShell: React.FC<{
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
}> = ({ theme, onToggleTheme, scrollContainerRef }) => {
  const location = useLocation();
  const isAnalyticsDashboard = location.pathname.startsWith('/dashboard');
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const canonicalUrl = `${window.location.origin}${location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
    const description = META_DESCRIPTIONS[location.pathname] ?? DEFAULT_DESCRIPTION;
    const updateMeta = (selector: string, attrName: 'name' | 'property', attrValue: string) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    };
    updateMeta('meta[name="description"]', 'name', 'description');
    updateMeta('meta[property="og:description"]', 'property', 'og:description');
  }, [location.pathname]);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden vignette">
      <motion.div
        className="relative w-full h-full bg-white overflow-hidden flex flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {!isAnalyticsDashboard && <Navbar />}

        <ScrollProvider containerRef={scrollContainerRef}>
          <ScrollToTop />
          <div
            ref={scrollContainerRef}
            className={
              isAnalyticsDashboard
                ? 'flex-1 w-full h-full overflow-hidden'
                : 'flex-1 w-full h-full overflow-y-auto overflow-x-hidden scrollbar-hide scroll-smooth'
            }
          >
            <div className={`min-h-full flex flex-col ${isAnalyticsDashboard ? '' : 'mobile-cta-safe'}`}>
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<RootRoute />} />
                  <Route path="/features" element={<FeaturesPage />} />
                  <Route path="/integrations" element={<IntegrationsPage />} />
                  <Route path="/enterprise" element={<EnterprisePage />} />
                  <Route path="/security" element={<SecurityPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/careers" element={<CareersPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  {blogPosts.map((post) => (
                    <Route key={post.path} path={post.path} element={<BlogPostPage post={post} />} />
                  ))}
                  {blogPosts.map((post) => (
                    <Route key={`${post.path}-slash`} path={`${post.path}/`} element={<BlogPostPage post={post} />} />
                  ))}
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/faq" element={<FaqPage />} />
                  <Route path="/n8n-hosting-bangladesh" element={<HostingPage />} />
                  <Route path="/n8n-tutorial-bangla" element={<TutorialsPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/refund-policy" element={<RefundPolicyPage />} />
                  <Route path="/overview" element={<OverviewPage />} />
                  <Route path="/modules" element={<ModulesPage />} />
                  <Route path="/course" element={<CoursePage />} />
                  <Route path="/courses" element={<CoursePage />} />
                  <Route path="/bundles" element={<BundlesPage />} />
                  <Route path="/certification" element={<CertificationPage />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/n8n-workflow-templates" element={<TemplatesPage />} />
                  <Route path="/help" element={<HelpPage />} />
                  <Route path="/n8n-automation-consultation" element={<ConsultationPage />} />
                  <Route path="/n8n-training-dhaka" element={<DhakaPage />} />
                  <Route path="/n8n-training-chittagong" element={<ChittagongPage />} />
                  <Route path="/n8n-training-sylhet" element={<SylhetPage />} />
                  <Route path="/overview" element={<OverviewPage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/student-dashboard" element={<StudentDashboardPage />} />
                  <Route path="/workflows" element={<WorkflowLibraryPage />} />
                  <Route path="/plans" element={<NewPricingPage />} />
                  <Route path="/payment/:planId" element={<PaymentPage />} />
                  <Route path="/live-class/:classId" element={<LiveClassPage classTitle="n8n Fundamentals" instructor="Seratul Alim" />} />
                  <Route path="/playground" element={<WorkflowPlaygroundPage />} />
                  <Route path="/achievements" element={<GamificationDashboard />} />
                  <Route path="/social-learning" element={<SocialLearningPage />} />
                  <Route path="/referrals" element={<ReferralProgramPage />} />
                  <Route path="/api-playground" element={<APITestingPlayground />} />
                  <Route path="/create-course" element={<CourseCreatorPage />} />
                  <Route path="/code-playground" element={<CodePlayground />} />
                  <Route path="/team" element={<TeamWorkspacePage />} />
                  <Route path="/marketplace" element={<MarketplacePage />} />
                  <Route path="/jobs" element={<JobBoardPage />} />
                  <Route path="/white-label" element={<WhiteLabelPage />} />
                  <Route path="/status" element={<StatusPage />} />

                  {/* Admin Routes */}
                  <Route path="/admin/test" element={<AdminTest />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />
                  <Route path="/admin/blog" element={<BlogListPage />} />
                  <Route path="/admin/blog/new" element={<BlogEditorPage />} />
                  <Route path="/admin/blog/edit/:id" element={<BlogEditorPage />} />
                  <Route path="/admin/users" element={<UserManagementPage />} />
                  <Route path="/admin/database" element={<DatabaseAdminPage />} />
                  <Route path="/admin/media" element={<MediaLibraryPage />} />
                  <Route path="/admin/settings" element={<SiteSettingsPage />} />
                  <Route path="/admin/analytics" element={<AnalyticsPage />} />
                  <Route path="/admin/logs" element={<ActivityLogsPage />} />
                  <Route path="/admin/backup" element={<BackupPage />} />
                  <Route path="/admin/seo" element={<SEOToolsPage />} />
                  <Route path="/admin/email" element={<EmailManagerPage />} />
                  <Route path="/admin/security" element={<SecurityPage />} />
                  <Route path="/admin/performance" element={<PerformancePage />} />
                  <Route path="/admin/theme" element={<ThemeCustomizerPage />} />

                  <Route
                    path="/dashboard/admin/*"
                    element={
                      <RequireAuth>
                        <AnalyticsDashboard theme={theme} onToggleTheme={onToggleTheme} mode="admin" />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/dashboard/*"
                    element={
                      <RequireAuth>
                        <AnalyticsDashboard theme={theme} onToggleTheme={onToggleTheme} />
                      </RequireAuth>
                    }
                  />
                  <Route path="/workspace-dashboard" element={<DashboardPage />} />
                  <Route path="/sign-in" element={<SignInPage />} />
                  <Route path="/sign-up" element={<SignUpPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/book-demo" element={<BookDemoPage />} />
                  <Route path="*" element={<BlogPostPage />} />
                </Routes>
              </main>
              {!isAnalyticsDashboard && (
                <Footer isActive isDark={theme === 'dark'} onToggleTheme={onToggleTheme} />
              )}
            </div>
          </div>
        </ScrollProvider>
      </motion.div>
    </div>
  );
};

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-[100dvh] items-center justify-center text-sm text-text-secondary">
        Loading...
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }
    const storedTheme = window.localStorage.getItem('theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return storedTheme;
    }
    return 'light';
  });

  // Ref for the scrollable container
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('theme-dark', theme === 'dark');
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell theme={theme} onToggleTheme={handleToggleTheme} scrollContainerRef={scrollContainerRef} />
        <HelpCenter />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
