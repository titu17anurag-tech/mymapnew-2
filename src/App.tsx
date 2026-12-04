import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveViewer } from './components/InteractiveViewer';
import { CostCalculator } from './components/CostCalculator';
import { PlansGallery } from './components/PlansGallery';
import { WorkflowSteps } from './components/WorkflowSteps';
import { PricingPackages } from './components/PricingPackages';
import { VastuGuide } from './components/VastuGuide';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AssociatePartner } from './components/AssociatePartner';
import { RequirementModal } from './components/RequirementModal';
import { MyOrdersModal } from './components/MyOrdersModal';
import { SampleDrawingModal } from './components/SampleDrawingModal';
import { PlanDetailModal } from './components/PlanDetailModal';
import { FloatingWhatsApp, AppPlatform } from './components/FloatingWhatsApp';
import { FloorPlanItem, PackageId, PaymentMode, PlanOrderRecord } from './types';

export default function App() {
  const [isRequirementModalOpen, setIsRequirementModalOpen] = useState(false);
  const [isMyOrdersOpen, setIsMyOrdersOpen] = useState(false);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [appModalPlatform, setAppModalPlatform] = useState<AppPlatform | null>(null);
  const [selectedPlanForDetail, setSelectedPlanForDetail] = useState<FloorPlanItem | null>(null);
  const [initialPlanForRequirement, setInitialPlanForRequirement] = useState<string | undefined>(undefined);
  const [initialPackageId, setInitialPackageId] = useState<PackageId>('starter');
  const [initialPaymentMode, setInitialPaymentMode] = useState<PaymentMode | undefined>(undefined);
  const [templateOrderForRequirement, setTemplateOrderForRequirement] =
    useState<PlanOrderRecord | null>(null);

  const handleOpenRequirement = (
    planTitle?: string,
    packageId: PackageId = 'starter',
    mode?: PaymentMode,
  ) => {
    setTemplateOrderForRequirement(null);
    setInitialPlanForRequirement(planTitle);
    setInitialPackageId(packageId);
    setInitialPaymentMode(mode);
    setIsRequirementModalOpen(true);
  };

  const handleReuseOrder = (order: PlanOrderRecord) => {
    setTemplateOrderForRequirement(order);
    setInitialPlanForRequirement(undefined);
    setInitialPackageId(order.packageId);
    setInitialPaymentMode(order.paymentMode);
    setIsRequirementModalOpen(true);
  };

  const handleOpenSampleDrawing = () => {
    setIsSampleModalOpen(true);
  };

  const handleSelectPackage = (
    packageName: string,
    packageId: PackageId,
    mode: PaymentMode = 'whatsapp',
  ) => {
    handleOpenRequirement(`Package: ${packageName}`, packageId, mode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EE] dark:bg-[#1A1614] text-[#574D46] dark:text-[#F4F1EE] transition-colors duration-200">
      {/* Top 3-Zone Navigation Bar with Menu Tab */}
      <Navbar
        onOpenRequirementModal={() => handleOpenRequirement()}
        onOpenMyOrders={() => setIsMyOrdersOpen(true)}
        onOpenAppInstall={(platform) => setAppModalPlatform(platform)}
      />

      <main className="flex-1">
        {/* Hero Section matching the image visual & core ₹499 value prop */}
        <Hero
          onOpenRequirementModal={() => handleOpenRequirement()}
          onOpenSampleModal={handleOpenSampleDrawing}
        />

        {/* Interactive 3D & 2D Floor Plan Explorer */}
        <InteractiveViewer
          onSelectPlanForRequirement={(planTitle) => handleOpenRequirement(planTitle)}
        />

        {/* Cost & Construction Budget Estimator */}
        <CostCalculator
          onOpenRequirementModal={() => handleOpenRequirement()}
        />

        {/* Standard Indian Plot Plans Catalog */}
        <PlansGallery
          onSelectPlan={(plan) => setSelectedPlanForDetail(plan)}
          onOpenRequirementForPlan={(planTitle) => handleOpenRequirement(planTitle)}
        />

        {/* 4-Step Simple | Smart | Affordable Process */}
        <WorkflowSteps
          onOpenRequirementModal={() => handleOpenRequirement()}
        />

        {/* Transparent ₹499 Pricing Packages */}
        <PricingPackages
          onSelectPackage={handleSelectPackage}
          onOpenMyOrders={() => setIsMyOrdersOpen(true)}
        />

        {/* 100% Vastu Shastra Guidelines & Orientation Section */}
        <VastuGuide />

        {/* Associate Partner Program - Open for Any Area */}
        <AssociatePartner />

        {/* Verified Social Proof & Customer Reviews */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer onOpenRequirementModal={() => handleOpenRequirement()} />

      {/* Modals & Overlays */}
      <RequirementModal
        isOpen={isRequirementModalOpen}
        onClose={() => setIsRequirementModalOpen(false)}
        initialPlan={initialPlanForRequirement}
        initialPackageId={initialPackageId}
        initialPaymentMode={initialPaymentMode}
        initialOrderData={templateOrderForRequirement}
        onOpenMyOrders={() => setIsMyOrdersOpen(true)}
      />

      <MyOrdersModal
        isOpen={isMyOrdersOpen}
        onClose={() => setIsMyOrdersOpen(false)}
        onStartNewOrder={() => handleOpenRequirement(undefined, 'starter', 'prepaid')}
        onReuseOrder={handleReuseOrder}
      />

      <SampleDrawingModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
        onProceedToOrder={() => handleOpenRequirement('Official Sample Blueprint Style')}
      />

      <PlanDetailModal
        plan={selectedPlanForDetail}
        onClose={() => setSelectedPlanForDetail(null)}
        onOrderPlan={(planTitle) => handleOpenRequirement(planTitle)}
      />

      {/* Floating Compact iOS/Android App Install & WhatsApp Dock */}
      <FloatingWhatsApp
        onClick={() => handleOpenRequirement()}
        appModalPlatform={appModalPlatform}
        onChangeAppModalPlatform={setAppModalPlatform}
      />
    </div>
  );
}
