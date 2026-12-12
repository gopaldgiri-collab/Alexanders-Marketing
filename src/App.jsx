import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { appUrl } from "@/constants/urls";
import About from "@/pages/marketing/About";
import Business from "@/pages/marketing/BusinessPublic";
import Citizens from "@/pages/marketing/CitizensPublic";
import Contact from "@/pages/marketing/Contact";
import Economy from "@/pages/marketing/Economy";
import FeaturePage from "@/pages/marketing/FeaturePage";
import Faq from "@/pages/marketing/Faq";
import HowItWorks from "@/pages/marketing/HowItWorks";
import Home from "@/pages/marketing/Home";
import Join from "@/pages/marketing/Join";
import LegalPage from "@/pages/marketing/LegalPage";
import Life from "@/pages/marketing/Life";
import NotFound from "@/pages/marketing/NotFound";
import Properties from "@/pages/marketing/Properties";
import { CityHub, InterestHub, PublicExperience, SeoLanding } from "@/pages/marketing/SeoPages";
import World from "@/pages/marketing/WorldPublic";
import "@/App.css";

function AppRedirect({ targetPath }) {
  const location = useLocation();
  const href = appUrl(`${targetPath || location.pathname}${location.search}${location.hash}`);
  useEffect(() => {
    window.location.replace(href);
  }, [href]);
  return <a href={href}>Continue to Alexanders.life</a>;
}

const APP_ROUTES = [
  "/login", "/register", "/forgot-password", "/reset-password",
  "/onboarding", "/dashboard", "/profile", "/invite", "/profile/identity",
  "/experiences/:experienceId", "/admin/safety", "/admin/invites", "/connections",
  "/person/:alexanderId", "/wallet", "/market", "/market/asset/:assetId", "/assets",
  "/world/country/:countryId", "/world/city/:cityId", "/world/district/:nodeId",
  "/world/place/:nodeId", "/world/building/:nodeId", "/my-home",
  "/citizen/:alexanderId", "/citizen/:alexanderId/life", "/messages", "/notifications",
  "/work", "/skills", "/products", "/events", "/business/new", "/business/mine",
  "/business/:businessId", "/business/:businessId/manage", "/settings",
];

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/welcome" element={<Navigate to="/" replace />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/economy" element={<Economy />} />
      <Route path="/life" element={<Life />} />
      <Route path="/about" element={<About />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/meet-people" element={<SeoLanding page="meet-people" />} />
      <Route path="/make-friends" element={<SeoLanding page="make-friends" />} />
      <Route path="/travel-friends" element={<SeoLanding page="travel-friends" />} />
      <Route path="/activity-partners" element={<SeoLanding page="activity-partners" />} />
      <Route path="/social-discovery" element={<SeoLanding page="social-discovery" />} />
      <Route path="/people/:city" element={<CityHub />} />
      <Route path="/dating/:city" element={<CityHub dating />} />
      <Route path="/interests/:slug" element={<InterestHub />} />
      <Route path="/e/:experienceId" element={<PublicExperience />} />
      <Route path="/join/:code" element={<Join />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/terms" element={<LegalPage page="terms" />} />
      <Route path="/privacy" element={<LegalPage page="privacy" />} />
      <Route path="/digital-economy-disclaimer" element={<LegalPage page="disclaimer" />} />
      <Route path="/discover" element={<FeaturePage page="discover" />} />
      <Route path="/dating" element={<FeaturePage page="dating" />} />
      <Route path="/friendship" element={<FeaturePage page="friendship" />} />
      <Route path="/experiences" element={<FeaturePage page="experiences" />} />
      <Route path="/world" element={<World />} />
      <Route path="/citizens" element={<Citizens />} />
      <Route path="/business" element={<Business />} />
      <Route path="/create" element={<AppRedirect targetPath="/products" />} />
      <Route path="/social" element={<AppRedirect targetPath="/citizens" />} />
      {APP_ROUTES.map((path) => <Route key={path} path={path} element={<AppRedirect />} />)}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Toaster theme="light" position="top-center"
        toastOptions={{ style: { background: "#ffffff", border: "1px solid rgba(200,162,74,0.35)", color: "#1a1509", borderRadius: "16px" } }} />
    </BrowserRouter>
  );
}
