'use client';

import { useState } from 'react';
import StepsSidebar from './StepsSidebar';
import HorizontalSteps from '../steps/HorizontalSteps';
import CombinedProcessCard from '../cards/CombinedProcessCard';
import PaymentCard from '../cards/PaymentCard';
import ReviewCard from '../cards/ReviewCard';
import MobileStepIndicator from '../ui/MobileStepIndicator';

export default function Dashboard() {
  const [currentStep] = useState(3);
  
  const sidebarSteps = [
    { id: 1, title: 'Basic Details', status: 'completed' as const },
    { id: 2, title: 'Company Details', status: 'completed' as const },
    { id: 3, title: 'Subscription plan', status: 'current' as const },
    { id: 4, title: 'Payment details', status: 'upcoming' as const }
  ];
  
  const horizontalSteps = [
    { id: 1, title: 'Card Details', subtitle: 'Completed', status: 'completed' as const },
    { id: 2, title: 'Form Review', subtitle: 'Completed', status: 'completed' as const },
    { id: 3, title: 'Authenticate OTP', subtitle: 'In Progress', status: 'current' as const },
    { id: 4, title: 'Create Code', subtitle: '', status: 'upcoming' as const }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Step Indicator - Only visible on mobile */}
      <div className="lg:hidden bg-white border-b border-gray-100 p-4">
        <MobileStepIndicator currentStep={currentStep} totalSteps={4} />
      </div>
      
      <div className="p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Mobile-first grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:block lg:col-span-1">
              <StepsSidebar steps={sidebarSteps} />
            </div>
            
            {/* Main Content Area */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Top Row - Horizontal Steps */}
                <div className="xl:col-span-2">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 md:p-6">
                    <HorizontalSteps steps={horizontalSteps} />
                  </div>
                </div>
                
                {/* Left Column - Combined blue card + Application Review */}
                <div className="flex flex-col gap-6">
                  {/* Combined Card Details + Form Review in one blue card */}
                  <CombinedProcessCard />
                  
                  {/* Application Review Card */}
                  <ReviewCard
                    title="Application Review"
                    description="Application and forms will go through a step by step review process."
                    timeRemaining="48 hours"
                    progress={75}
                  />
                </div>
                
                {/* Right Column - Only Payment Card */}
                <div className="flex flex-col gap-4">
                  <PaymentCard />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}