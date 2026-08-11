import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AssistantProvider } from "./components/assistant/AssistantProvider";
import UnnatiWidget from "./components/assistant/UnnatiWidget";
import GuestRoute from "./components/auth/GuestRoute";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminRoute from "./components/auth/AdminRoute";

import VerifyEmail from "./pages/VerifyEmail";
import AdminDashboard from "./pages/AdminDashboard";
import BusinessSetupForm from "./pages/BusinessSetupForm";
import BusinessStatusPending from "./pages/BusinessStatusPending";
import LocalBoostHomepage from "./pages/LocalBoostHomepage";
import ServiceDetail from "./pages/ServiceDetail";
import SignInSignUp from "./pages/SignInSignUp";
import UserDashboard from "./pages/UserDashboard";
import ServiceForm from "./pages/ServiceForm";
import Services from "./pages/Services";
import SuccessStories from "./pages/SuccessStories";
import SuccessStoryDetail from "./pages/SuccessStoryDetail";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Command Centre
import CommandCentreLayout from "./components/layout/CommandCentreLayout";
import Businesses from "./pages/commandcentre/Businesses";
import ServicesAdmin from "./pages/commandcentre/Services";
import Pricing from "./pages/commandcentre/Pricing";
import PricingForm from "./pages/commandcentre/PricingForm";
import Testimonials from "./pages/commandcentre/Testimonials";
import TestimonialForm from "./pages/commandcentre/TestimonialForm";
import Settings from "./pages/commandcentre/Settings";
import Dashboard from "./pages/commandcentre/Dashboard";
import Analytics from "./pages/commandcentre/Analytics";
import Emailing from "./pages/commandcentre/Emailing";
import CreateTemplate from "./pages/commandcentre/CreateTemplate";

function App() {
  return (
    <BrowserRouter>
      <AssistantProvider>
        <Routes>

          {/* PUBLIC */}
          <Route path="/" element={<LocalBoostHomepage />} />
          
          {/* GUEST */}
          <Route path="/verify-email/:token" element={<GuestRoute><VerifyEmail /></GuestRoute>} />
          <Route path="/sign-in" element={<GuestRoute><SignInSignUp /></GuestRoute>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* BUSINESS (PROTECTED) */}
          <Route path="/business-setup" element={<ProtectedRoute><BusinessSetupForm /></ProtectedRoute>} />
          <Route path="/business-status" element={<ProtectedRoute><BusinessStatusPending /></ProtectedRoute>} />

          {/* USER (PROTECTED) */}
          <Route path="/user-dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />

          {/* SERVICE (PUBLIC) */}
          <Route path="/services" element={<Services />} />
          <Route path="/service/:id" element={<ServiceDetail />} />

          {/* SUCCESS STORIES (PUBLIC) */}
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/success-stories/:id" element={<SuccessStoryDetail />} />

          {/* MARKETING PAGES (PUBLIC) */}
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />

          {/* ADMIN */}
          <Route path="/admin" element={<Navigate to="/admin/commandcentre" replace />} />
          <Route path="/admin-legacy" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin-legacy/:tab" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/service/new" element={<AdminRoute><ServiceForm /></AdminRoute>} />
          <Route path="/admin/service/edit/:id" element={<AdminRoute><ServiceForm /></AdminRoute>} />

          {/* COMMAND CENTRE */}
          <Route path="/admin/commandcentre" element={<AdminRoute><CommandCentreLayout /></AdminRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="businesses" element={<Businesses />} />
            <Route path="services" element={<ServicesAdmin />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="pricing/create" element={<PricingForm />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="testimonials/create" element={<TestimonialForm />} />
            <Route path="testimonials/edit/:id" element={<TestimonialForm />} />
            <Route path="emailing" element={<Emailing />} />
            <Route path="emailing/create-template" element={<CreateTemplate />} />
            <Route path="settings" element={<Settings />} />
          </Route>

        </Routes>
        <UnnatiWidget />
      </AssistantProvider>
    </BrowserRouter>
  );
}

export default App;