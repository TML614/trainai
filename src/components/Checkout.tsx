import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, CreditCard, Calendar, CheckCircle2, ArrowRight, ArrowLeft, Lock, Download, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import { getFundingProfile } from '../lib/fundingLogic';
import { calculateTotalPrice } from '../lib/pricing';
import TrustSection from './TrustSection';

export default function Checkout({ companyData, selectedPackage, onComplete, onBack }: { companyData: any, selectedPackage: any, onComplete: () => void, onBack: () => void }) {
  const state = companyData.state || 'Unknown';
  const fundingProfile = getFundingProfile(state);
  
  const [paymentMethod, setPaymentMethod] = useState<'upfront' | 'plan' | 'reimbursement'>(
    fundingProfile.isAvailable ? 'reimbursement' : 'plan'
  );
  
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (fundingProfile.isAvailable) {
      setPaymentMethod('reimbursement');
    } else {
      setPaymentMethod('plan');
    }
  }, [fundingProfile.isAvailable]);
  
  const pkg = selectedPackage || { name: 'AI Workflow Training', price: 1200, priceType: 'per_employee', duration: '4 Weeks' };
  const totalPrice = calculateTotalPrice(pkg, companyData);

  const handleComplete = () => {
    setIsSuccess(true);
    // Optional: trigger install prompt logic here if needed
  };

  const handleInstall = () => {
    // Simulate install logic
    const btn = document.activeElement as HTMLButtonElement;
    if (btn) {
      const originalText = btn.innerText;
      btn.innerText = 'Installing...';
      setTimeout(() => {
        btn.innerText = 'Installed!';
        btn.classList.replace('bg-indigo-600', 'bg-emerald-600');
        btn.classList.replace('hover:bg-indigo-700', 'hover:bg-emerald-700');
        setTimeout(() => onComplete(), 1000);
      }, 1500);
    } else {
      onComplete();
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-8 text-center"
        >
          <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {paymentMethod === 'reimbursement' ? 'Application Started!' : 'Payment Successful!'}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            {paymentMethod === 'reimbursement' 
              ? `We've initiated your ${fundingProfile.programName} application. You'll receive an email with next steps.` 
              : 'Your training package is confirmed. Your team can start learning immediately.'}
          </p>
          
          <div className="space-y-4">
            <button
              onClick={handleInstall}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Download className="w-5 h-5" />
              Install App for Daily Access
            </button>
            <button
              onClick={onComplete}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-4 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <LayoutDashboard className="w-5 h-5" />
              Go to Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8">
        
        {/* Left Column: Payment Options */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Select Payment Method</h2>
            
            <div className="space-y-4">
              {/* Reimbursement Option (if eligible) */}
              {fundingProfile.isAvailable && (
                <label className={cn(
                  "block p-6 rounded-2xl border-2 cursor-pointer transition-all relative overflow-hidden",
                  paymentMethod === 'reimbursement' ? "border-emerald-500 bg-emerald-50/50" : "border-slate-200 hover:border-emerald-200"
                )}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="reimbursement" 
                    checked={paymentMethod === 'reimbursement'}
                    onChange={() => setPaymentMethod('reimbursement')}
                    className="sr-only"
                  />
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                      paymentMethod === 'reimbursement' ? "border-emerald-500 bg-emerald-500" : "border-slate-300"
                    )}>
                      {paymentMethod === 'reimbursement' && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-slate-900 text-lg">State Reimbursement</span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase">
                          <ShieldCheck className="w-3 h-3" /> Eligible
                        </span>
                      </div>
                      <p className="text-slate-600 text-sm mb-3">Pay $0 today. We handle the {fundingProfile.programName} application and bill the state directly.</p>
                      
                      {paymentMethod === 'reimbursement' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 border-t border-emerald-200/50">
                          <p className="text-sm text-emerald-800 font-medium flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" /> Compliance tracking enabled
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </label>
              )}

              {/* Payment Plan */}
              <label className={cn(
                "block p-6 rounded-2xl border-2 cursor-pointer transition-all",
                paymentMethod === 'plan' ? "border-indigo-600 bg-indigo-50/50" : "border-slate-200 hover:border-indigo-200"
              )}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="plan" 
                  checked={paymentMethod === 'plan'}
                  onChange={() => setPaymentMethod('plan')}
                  className="sr-only"
                />
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                    paymentMethod === 'plan' ? "border-indigo-600 bg-indigo-600" : "border-slate-300"
                  )}>
                    {paymentMethod === 'plan' && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-900 text-lg">3-Month Plan</span>
                      <span className="font-bold text-slate-900">${Math.round(totalPrice / 3).toLocaleString()}/mo</span>
                    </div>
                    <p className="text-slate-600 text-sm">Split your payment into 3 easy monthly installments. 0% interest.</p>
                    
                    {paymentMethod === 'plan' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-6 mt-4 border-t border-indigo-100">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Card Information</label>
                            <div className="relative">
                              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                              <input type="text" placeholder="Card number" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="MM / YY" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                            <input type="text" placeholder="CVC" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </label>

              {/* Pay Upfront */}
              <label className={cn(
                "block p-6 rounded-2xl border-2 cursor-pointer transition-all",
                paymentMethod === 'upfront' ? "border-indigo-600 bg-indigo-50/50" : "border-slate-200 hover:border-indigo-200"
              )}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="upfront" 
                  checked={paymentMethod === 'upfront'}
                  onChange={() => setPaymentMethod('upfront')}
                  className="sr-only"
                />
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                    paymentMethod === 'upfront' ? "border-indigo-600 bg-indigo-600" : "border-slate-300"
                  )}>
                    {paymentMethod === 'upfront' && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-900 text-lg">Pay Upfront</span>
                      <span className="font-bold text-slate-900">${(totalPrice * 0.9).toLocaleString()}</span>
                    </div>
                    <p className="text-slate-600 text-sm">Save 10% when you pay in full today.</p>

                    {paymentMethod === 'upfront' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-6 mt-4 border-t border-indigo-100">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Card Information</label>
                            <div className="relative">
                              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                              <input type="text" placeholder="Card number" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="MM / YY" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                            <input type="text" placeholder="CVC" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </label>

            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 sticky top-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{pkg.name} Training Package</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{pkg.duration} Program</p>
                </div>
                <span className="font-medium text-slate-900 dark:text-white">${totalPrice.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 dark:text-slate-400">Ongoing Training Portal</span>
                <span className="text-slate-900 dark:text-white">Included</span>
              </div>

              {paymentMethod === 'upfront' && (
                <div className="flex justify-between items-center text-sm text-emerald-600 dark:text-emerald-400 font-medium pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>Pay Upfront Discount (10%)</span>
                  <span>-${(totalPrice * 0.1).toLocaleString()}</span>
                </div>
              )}
              
              {paymentMethod === 'reimbursement' && (
                <div className="flex justify-between items-center text-sm text-emerald-600 dark:text-emerald-400 font-medium pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>State Reimbursement Covered</span>
                  <span>-${totalPrice.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-slate-900 dark:text-white">Total Due Today</span>
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  ${paymentMethod === 'reimbursement' ? '0' : paymentMethod === 'upfront' ? (totalPrice * 0.9).toLocaleString() : Math.round(totalPrice / 3).toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={handleComplete}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-indigo-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-slate-800 dark:hover:bg-indigo-700 transition-colors shadow-sm mb-4"
            >
              {paymentMethod === 'reimbursement' ? 'Start Application' : 'Complete Purchase'}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Lock className="w-3 h-3" />
              Secure, encrypted checkout
            </div>
          </div>
          
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors px-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Booking
          </button>
        </div>

      </div>
      
      {/* Trust Section */}
      <div className="max-w-5xl mx-auto mt-16">
        <TrustSection />
      </div>
    </div>
  );
}
