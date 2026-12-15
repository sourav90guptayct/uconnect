import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";
import Analytics from "./components/Analytics";
import { dishAntennas } from "./data/dishAntennas";

// Signed-in dashboards load on demand so public pages don't download them
const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));
const AdminSidebar = lazy(() => import("./components/dashboard/AdminSidebar"));
const CandidateSidebar = lazy(() => import("./components/dashboard/CandidateSidebar"));
const EmployeeSidebar = lazy(() => import("./components/dashboard/EmployeeSidebar"));
const RoleGuard = lazy(() => import("./components/dashboard/RoleGuard"));

// Public routes
const ServicesPage = lazy(() => import("./pages/Services"));
const CareersPage = lazy(() => import("./pages/Careers"));
const AboutPage = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Auth = lazy(() => import("./pages/Auth"));
const Register = lazy(() => import("./pages/Register"));
const Jobs = lazy(() => import("./pages/Jobs"));
const JobDetails = lazy(() => import("./pages/JobDetails"));
const Support = lazy(() => import("./pages/Support"));
const BusinessPractices = lazy(() => import("./pages/BusinessPractices"));
const Governance = lazy(() => import("./pages/Governance"));
const QualityHSE = lazy(() => import("./pages/QualityHSE"));
const Clients = lazy(() => import("./pages/Clients"));
const Products = lazy(() => import("./pages/Products"));
const DishAntennaPage = lazy(() => import("./pages/DishAntenna"));
const Shop = lazy(() => import("./pages/Shop"));
const TeltonikaNetworks = lazy(() => import("./pages/TeltonikaNetworks"));
const Networks = lazy(() => import("./pages/Networks"));
const ManagedServices = lazy(() => import("./pages/ManagedServices"));
const InfraInstallation = lazy(() => import("./pages/InfraInstallation"));
const ResourceManagement = lazy(() => import("./pages/ResourceManagement"));
const ScreeningL2NetworkEngineer = lazy(() => import("./pages/ScreeningL2NetworkEngineer"));
const SeoLanding = lazy(() => import("./pages/SeoLanding"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));

// Legacy admin (kept for job posting dialogs and system users)
const LegacyAdmin = lazy(() => import("./pages/Admin"));

// Admin dashboard
const AdminOverview = lazy(() => import("./pages/admin/Overview"));
const AdminJobs = lazy(() => import("./pages/admin/Jobs"));
const AdminCandidates = lazy(() => import("./pages/admin/Candidates"));
const AdminScreenings = lazy(() => import("./pages/admin/Screenings"));
const AdminEmployees = lazy(() => import("./pages/admin/Employees"));
const AdminContacts = lazy(() => import("./pages/admin/Contacts"));
const AdminSettings = lazy(() => import("./pages/admin/Settings"));
const AdminRegister = lazy(() => import("./pages/admin/RegisterAdmin"));

// Candidate dashboard
const CandidateOverview = lazy(() => import("./pages/candidate/Overview"));
const CandidateProfile = lazy(() => import("./pages/candidate/Profile"));
const CandidateEducation = lazy(() => import("./pages/candidate/Education"));
const CandidateExperience = lazy(() => import("./pages/candidate/Experience"));
const CandidateSkills = lazy(() => import("./pages/candidate/Skills"));
const CandidateApplications = lazy(() => import("./pages/candidate/Applications"));
const CandidateScreenings = lazy(() => import("./pages/candidate/Screenings"));

// Employee dashboard
const EmployeeMyDay = lazy(() => import("./pages/employee/MyDay"));
const EmployeeTasks = lazy(() => import("./pages/employee/Tasks"));
const EmployeeAttendance = lazy(() => import("./pages/employee/Attendance"));
const EmployeeProfile = lazy(() => import("./pages/employee/Profile"));

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-accent border-t-transparent" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Analytics />
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/29clh4959" element={<DishAntennaPage product={dishAntennas[0]} />} />
              <Route path="/products/32clh4959" element={<DishAntennaPage product={dishAntennas[1]} />} />
              <Route path="/products/34clh4959" element={<DishAntennaPage product={dishAntennas[2]} />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:handle" element={<Shop />} />
              <Route path="/teltonika-networks" element={<TeltonikaNetworks />} />
              <Route path="/networks" element={<Networks />} />
              <Route path="/managed-services" element={<ManagedServices />} />
              <Route path="/infra-installation" element={<InfraInstallation />} />
              <Route path="/resource-management" element={<ResourceManagement />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />

              <Route path="/register" element={<Register />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/support" element={<Support />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/contact" element={<Navigate to="/?section=contact" replace />} />
              <Route path="/business-practices" element={<BusinessPractices />} />
              <Route path="/governance" element={<Governance />} />
              <Route path="/quality-hse" element={<QualityHSE />} />
              <Route path="/solutions/:slug" element={<SeoLanding group="solutions" />} />
              <Route path="/services/:slug" element={<SeoLanding group="services" />} />
              <Route path="/products/:slug" element={<SeoLanding group="products" />} />
              <Route path="/industries/:slug" element={<SeoLanding group="industries" />} />
              <Route path="/regions/:slug" element={<SeoLanding group="regions" />} />
              <Route path="/careers/screening/l2-network-engineer" element={<ScreeningL2NetworkEngineer />} />

              {/* Redirects for legacy paths */}
              <Route path="/profile" element={<Navigate to="/candidate/profile" replace />} />
              <Route path="/my-applications" element={<Navigate to="/candidate/applications" replace />} />
              <Route path="/employer-dashboard" element={<Navigate to="/employee" replace />} />

              {/* Candidate dashboard */}
              <Route
                path="/candidate"
                element={
                  <RoleGuard require="auth">
                    <DashboardLayout sidebar={<CandidateSidebar />} title="My Career" />
                  </RoleGuard>
                }
              >
                <Route index element={<CandidateOverview />} />
                <Route path="profile" element={<CandidateProfile />} />
                <Route path="education" element={<CandidateEducation />} />
                <Route path="experience" element={<CandidateExperience />} />
                <Route path="skills" element={<CandidateSkills />} />
                <Route path="applications" element={<CandidateApplications />} />
                <Route path="screenings" element={<CandidateScreenings />} />
              </Route>

              {/* Employee dashboard */}
              <Route
                path="/employee"
                element={
                  <RoleGuard require="auth">
                    <DashboardLayout sidebar={<EmployeeSidebar />} title="Workspace" />
                  </RoleGuard>
                }
              >
                <Route index element={<EmployeeMyDay />} />
                <Route path="tasks" element={<EmployeeTasks />} />
                <Route path="attendance" element={<EmployeeAttendance />} />
                <Route path="profile" element={<EmployeeProfile />} />
              </Route>

              {/* Admin dashboard */}
              <Route
                path="/admin"
                element={
                  <RoleGuard require="admin">
                    <DashboardLayout sidebar={<AdminSidebar />} title="Admin Console" />
                  </RoleGuard>
                }
              >
                <Route index element={<AdminOverview />} />
                <Route path="jobs" element={<AdminJobs />} />
                <Route path="candidates" element={<AdminCandidates />} />
                <Route path="screenings" element={<AdminScreenings />} />
                <Route path="employees" element={<AdminEmployees />} />
                <Route path="contacts" element={<AdminContacts />} />
                <Route path="register" element={<AdminRegister />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>

              {/* Legacy full admin (job posting, system users) — still reachable */}
              <Route path="/admin/legacy" element={<LegacyAdmin />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
