import React, { useEffect, useState } from 'react';
import { Check, Clock, KeyRound, Mail, Smartphone, Laptop, ShieldCheck } from 'lucide-react';
import AppSumoRedeem from '../AppSumoRedeem';

declare global {
  interface Window {
    Paddle?: any;
    PaystackPop?: any;
  }
}

const INCLUDED = [
  'Removes the 30-minute trial limit',
  'Offline captions for video and audio files',
  'Nothing uploaded, ever',
  'Email support at support@stackbuildco.com',
];

const Pricing: React.FC = () => {
  const [email, setEmail] = useState('');

  useEffect(() => {
    // 1. Initialize Paddle Billing v2
    if (window.Paddle) {
      window.Paddle.Environment.set('production');
      window.Paddle.Initialize({
        token: "live_722a5747933737e59bb2a41425e",
        eventCallback: (event: any) => {
          if (event.name === 'checkout.completed') {
            console.log("Paddle payment successful!", event);
            const transactionId = event.data?.transaction_id || event.data?.id || "";
            if (transactionId) {
              window.location.href = `https://api.caption.stackbuildco.com/thank-you?transaction_id=${transactionId}`;
            } else {
              alert("Payment successful! Please check your email for your activation license key.");
            }
          }
        }
      });
    }

    // 2. Dynamically Load Paystack Inline Script
    const paystackScript = document.createElement('script');
    paystackScript.src = "https://js.paystack.co/v1/inline.js";
    paystackScript.async = true;
    document.body.appendChild(paystackScript);

    return () => {
      if (document.body.contains(paystackScript)) {
        document.body.removeChild(paystackScript);
      }
    };
  }, []);

  // --- PAYSTACK CHECKOUT HANDLER ---
  const handlePaystackCheckout = () => {
    if (!email) {
      alert("Please enter your email address first.");
      return;
    }
    if (!window.PaystackPop) {
      alert("Paystack SDK failed to load. Please check your connection.");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: 'pk_live_cfefbefad18f3c6235cad6abcbaad29d3d59cb7d',
      email: email,
      plan: 'PLN_vdcec0ugufb4lpk',
      ref: 'CLP_' + Math.floor((Math.random() * 1000000000) + 1).toString(),
      callback: function(response: any) {
        console.log("Paystack payment successful!", response);
        window.location.href = `https://api.caption.stackbuildco.com/thank-you?reference=${response.reference}`;
      },
      onClose: function() {
        console.log("Paystack window closed.");
      }
    });

    handler.openIframe();
  };

  // --- PADDLE CHECKOUT HANDLER ---
  const handleOpenPaddleCheckout = (priceId: string) => {
    if (!window.Paddle) {
      alert("Paddle SDK failed to load. Please check your network connection and try again.");
      return;
    }

    window.Paddle.Checkout.open({
      items: [{ priceId: priceId, quantity: 1 }],
      customer: email ? { email: email } : undefined,
      settings: {
        displayMode: 'overlay',
        theme: 'dark',
        locale: 'en'
      }
    });
  };

  return (
    <div className="pricing-container min-h-screen bg-gray-50 px-5 py-16 text-center text-gray-900 dark:bg-[#0F172A] dark:text-slate-100">
      <div className="mx-auto max-w-5xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-white/10 dark:text-sky-300">
          <Clock className="h-3.5 w-3.5" />
          Every app starts with a free 30-minute trial
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight">
          Upgrade to <span className="text-gradient">Premium</span>
        </h1>
        <p className="mt-3 text-gray-600 dark:text-slate-400">
          Unlock the full potential of Live Caption Player on your phone and your computer.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] text-gray-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5"><Smartphone className="h-3.5 w-3.5 text-sky-400" /> Android</span>
          <span className="flex items-center gap-1.5"><Laptop className="h-3.5 w-3.5 text-sky-400" /> Windows · macOS · Linux</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> 14-day money-back guarantee</span>
        </div>

        {/* Global Email Input */}
        <div className="mx-auto mt-10 max-w-sm text-left">
          <label htmlFor="pricing-email" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-slate-300">
            <Mail className="h-3.5 w-3.5" /> Your email (your license key is sent here)
          </label>
          <input
            id="pricing-email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        {/* Plan cards */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 items-stretch gap-6 pb-6 md:grid-cols-3">

          {/* Card 1: Monthly Plan */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-8 text-left dark:border-slate-700 dark:bg-slate-800">
            <div>
              <h3 className="text-lg font-bold">Monthly Plan</h3>
              <h2 className="my-4 text-4xl font-extrabold">
                $1.00<span className="text-base font-medium text-gray-500 dark:text-slate-400">/mo</span>
              </h2>
              <p className="mb-6 text-sm text-gray-500 dark:text-slate-400">Billed monthly. Cancel anytime.</p>
              <ul className="mb-8 space-y-2 text-xs text-gray-600 dark:text-slate-300">
                {INCLUDED.map((i) => (
                  <li key={i} className="flex items-start gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />{i}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleOpenPaddleCheckout('pri_01kwfsfg8m7zf71yznd9c8t0ra')}
                className="w-full rounded-lg bg-gray-900 px-5 py-3 font-bold text-white transition hover:bg-gray-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                Subscribe via Paddle
              </button>

              <button
                onClick={handlePaystackCheckout}
                className="w-full rounded-lg bg-sky-500 px-5 py-3 font-bold text-white transition hover:bg-sky-400"
              >
                Subscribe via Paystack
              </button>
            </div>
          </div>

          {/* Card 2: Lifetime Plan */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-emerald-500 bg-white p-8 text-left shadow-xl shadow-emerald-500/10 dark:bg-slate-800">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-900">
              BEST VALUE
            </div>

            <div>
              <h3 className="text-lg font-bold">Lifetime License</h3>
              <h2 className="my-4 text-4xl font-extrabold">
                $19.00<span className="text-base font-medium text-gray-500 dark:text-slate-400">/once</span>
              </h2>
              <p className="mb-6 text-sm text-gray-500 dark:text-slate-400">Pay once via Paddle, own it forever.</p>
              <ul className="mb-8 space-y-2 text-xs text-gray-600 dark:text-slate-300">
                {INCLUDED.map((i) => (
                  <li key={i} className="flex items-start gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />{i}</li>
                ))}
                <li className="flex items-start gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />No recurring charges</li>
              </ul>
            </div>

            <button
              onClick={() => handleOpenPaddleCheckout('pri_01kzk5qvnzdnt7grkjwg35vzpn')}
              className="w-full rounded-lg bg-emerald-500 px-5 py-3 font-bold text-slate-900 transition hover:bg-emerald-400"
            >
              Buy Lifetime (Paddle)
            </button>
          </div>

          {/* Card 3: AppSumo Redemption */}
          <div className="flex w-full flex-col">
            <AppSumoRedeem />
          </div>

        </div>

        {/* After purchase */}
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 text-left dark:border-slate-700 dark:bg-slate-800">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <KeyRound className="h-4 w-4 text-sky-500" /> After you pay
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            You will receive an activation license key by email. Enter the key in the app to activate it. The app checks the key
            with our server when it is online, and captioning itself always runs offline. If you do not receive your key within a few minutes, check your spam
            folder or write to <span className="font-semibold text-sky-600 dark:text-sky-400">support@stackbuildco.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
