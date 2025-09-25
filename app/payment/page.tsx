"use client";

import React, { useContext, useEffect, useState } from "react";
import { SelectedCarAmountContext } from "@/context/SelectedCarAmountContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const PaymentPage = () => {
  const context = useContext(SelectedCarAmountContext);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  if (!context) {
    return <div className="p-5 text-red-500">Payment context not available.</div>;
  }

const { carAmount, setCarAmount } = useContext(SelectedCarAmountContext);

  // Load Razorpay script safely
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setIsScriptLoaded(true);
    document.body.appendChild(script);
  }, []);

  const handlePayment = () => {
    if (!carAmount || !isScriptLoaded) {
      alert("Payment gateway not ready or amount missing.");
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string, // must exist in .env.local
      amount: Math.round(Number(carAmount) * 100), // Razorpay expects paise (integer)
      currency: "INR",
      name: "My App Booking",
      description: "Car Booking Payment",
      handler: function (response: any) {
        alert("✅ Payment Successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#FACC15",
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <div className="p-5">
    <h2 className="text-2xl font-bold mb-4">Payment Page</h2>
<p className="mb-3 text-lg">
  Amount: ₹{carAmount ? Number(carAmount).toFixed(2) : "0.00"}
</p>    <button
      className="w-full bg-yellow-400 p-2 rounded-md"
      onClick={handlePayment}
      disabled={!carAmount || !isScriptLoaded}
    >
      Pay Now
    </button>
  </div>
  );
};

export default PaymentPage;
