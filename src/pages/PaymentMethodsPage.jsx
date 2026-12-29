import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import api from '@/api/axios';
import { Link } from 'react-router-dom';
import ThemeToggle from '@/components/ThemeToggle';
import SkipToMain from '@/components/SkipToMain';

const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : Promise.resolve(null);

const priceMap = {
  basic: null,
  pro: 'price_1RlNC7B7LCNwTzAibT4mDcY9',
  premium: 'price_1RlNCNB7LCNwTzAiIjn7LENH',
};

export default function PaymentMethodsPage() {
  const [plan, setPlan] = useState(() => {
    const selectedPlan = localStorage.getItem('selectedPlan')?.toLowerCase();
    return ['basic', 'pro', 'premium'].includes(selectedPlan) ? selectedPlan : 'pro';
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleSubscribe = async () => {
  if (plan === 'basic') {
    setError('The Basic plan is free and does not require checkout.');
    return;
  }
  const selectedPriceId = priceMap[plan];
  if (!user) {
    setError('Please sign in before starting checkout.');
    return;
  }
  if (!selectedPriceId || !import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
    setError('Checkout is not configured for this plan. Please contact support.');
    return;
  }

  setLoading(true);
  setError('');

  try {
    const { data } = await api.post('/payment/create-checkout-session', {
      priceId: selectedPriceId,
      userId: user.id,
      plan,
    });

    const stripe = await stripePromise;
    if (!stripe) throw new Error('Stripe is not configured.');
    const { error: redirectError } = await stripe.redirectToCheckout({ sessionId: data.sessionId });
    if (redirectError) throw redirectError;
  } catch (err) {
    console.error('Checkout session error:', err);
    setError('Checkout could not be started. Please try again.');
  } finally {
    setLoading(false);
  }
};

  return (
    <>
    <SkipToMain />
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-background px-4 py-10 text-foreground sm:py-16">
      <div className="mx-auto max-w-lg rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link to="/plans" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Back to plans
        </Link>
        <ThemeToggle />
      </div>
      <h1 className="mb-6 text-center text-2xl font-bold text-foreground">Subscribe to a Plan</h1>

      <div className="mb-4">
        <label htmlFor="payment-plan" className="mb-2 block text-sm font-semibold text-foreground">
          Select a Plan
        </label>
        <select
          id="payment-plan"
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
        >
          <option value="basic">Basic - Free</option>
          <option value="pro">Pro - LKR 990/month</option>
          <option value="premium">Premium - LKR 1990/month</option>
        </select>
      </div>

      {error && (
        <div role="alert" className="mb-4 rounded-md border border-error/30 bg-destructive/10 p-3 text-sm text-error">
          {error}
        </div>
      )}

      {plan === 'basic' && (
        <p role="status" className="mb-4 text-sm text-muted-foreground">
          The Basic plan is free and does not require checkout.
        </p>
      )}

      <Button
        disabled={loading || plan === 'basic' || !import.meta.env.VITE_STRIPE_PUBLIC_KEY}
        onClick={plan === 'basic' ? () => setError('The Basic plan is free and does not require checkout.') : handleSubscribe}
        className="min-h-11 w-full text-base"
      >
        {loading ? 'Redirecting to Stripe…' : `Subscribe to ${plan.charAt(0).toUpperCase() + plan.slice(1)}`}
      </Button>
      </div>
    </main>
    </>
  );
}
