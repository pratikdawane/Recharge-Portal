import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

const StripeContainer = ({ clientSecret, onSuccess }) => {
    if (!stripePromise) {
        console.error("Stripe Publishable Key is missing in frontend .env");
        return <div className="text-red-500 text-center p-4">Stripe Configuration Error: Key Missing</div>;
    }

    const options = {
        // passing the client secret obtained from the server
        clientSecret: clientSecret,
    };

    return (
        <Elements stripe={stripePromise} options={options}>
            <CheckoutForm onSuccess={onSuccess} />
        </Elements>
    );
};

export default StripeContainer;
