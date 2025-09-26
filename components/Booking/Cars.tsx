
// "use client";

// import React, { useState, useContext } from "react";
// import CarsList from "@/data/CarsList";
// import { DirectionDataContext } from "@/context/DirectionDataContext";
// import { SelectedCarAmountContext } from "@/context/SelectedCarAmountContext";
// import { useRouter } from "next/navigation";

// export const Cars = () => {
//   const [selectedCar, setSelectedCar] = useState<number | undefined>();
//   const { directionData } = useContext(DirectionDataContext);
//   const { setCarAmount } = useContext(SelectedCarAmountContext);
//   const router = useRouter();

//   const getCost = (charges: number) => {
//     if (!directionData || !directionData.routes || directionData.routes.length === 0) return "0.00";
//     const distanceMiles = directionData.routes[0].distance * 0.000621371192;
//     return (charges * distanceMiles).toFixed(2);
//   };

//   const handleBook = () => {
//     if (selectedCar === undefined) {
//       alert("Please select a car first!");
//       return;
//     }
//     // calculate cost of selected car
//     const cost = parseFloat(getCost(CarsList[selectedCar].charges));
//     // store in context
//     setCarAmount(cost);
//     // move to payment page
//     router.push("/payment");
//   };

//   return (
//     <div className="mt-3">
//       <h2 className="font-semibold mb-2">Select Car</h2>
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
//         {CarsList.map((item, index) => (
//           <div
//             key={index}
//             className={`m-2 p-2 border rounded-md hover:border-yellow-400 cursor-pointer ${
//               index === selectedCar ? "border-yellow-400 border-[2px]" : "border-gray-300"
//             }`}
//             onClick={() => setSelectedCar(index)}
//           >
//             <img src={item.image} alt={item.name} width={75} height={90} className="w-full" />
//             <h2 className="text-[12px] text-gray-500 font-medium">
//               {item.name}
//               {directionData && directionData.routes ? (
//                 <span className="float-right font-medium">₹{getCost(item.charges)}</span>
//               ) : null}
//             </h2>
//           </div>
//         ))}
//       </div>

//       {/* Book Button */}
      
//     </div>
//   );
// };
"use client";

import React, { useState, useContext } from "react";
import CarsList from "@/data/CarsList";
import { DirectionDataContext } from "@/context/DirectionDataContext";
import { SelectedCarAmountContext } from "@/context/SelectedCarAmountContext";
import { useRouter } from "next/navigation";
import Script from "next/script";

export const Cars = () => {
  const [selectedCar, setSelectedCar] = useState<number | undefined>();
  const { directionData } = useContext(DirectionDataContext);
  const { setCarAmount } = useContext(SelectedCarAmountContext);
  const [isRazorpayReady, setIsRazorpayReady] = useState(false);

  const router = useRouter();

  const getCost = (charges: number): string => {
    if (!directionData?.routes?.length) return "0.00";
    const distanceMiles = directionData.routes[0].distance * 0.000621371192;
    return (charges * distanceMiles).toFixed(2);
  };

  const handleBook = async () => {
    try {
      if (selectedCar === undefined) {
        alert("Please select a car first!");
        return;
      }

      const cost = parseFloat(getCost(CarsList[selectedCar].charges));
      setCarAmount(cost);

      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: cost }),
      });

      const order = await res.json();

      if (!order?.id || !order?.amount) {
        alert("Failed to create payment order.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: order.amount,
        currency: "INR",
        name: "Uber Clone",
        description: "Ride Payment",
        order_id: order.id,
        handler: function (response: any) {
          alert("Payment successful!");
          console.log(response);
          router.push("/payment");
        },
        prefill: {
          name: "Saran",
          email: "saran@example.com",
          contact: "9999999999",
        },
        theme: { color: "#0000FF" },
      };

      if (typeof window !== "undefined" && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        alert("Razorpay is not ready yet. Please wait a moment.");
      }
    } catch (error) {
      console.error("🔥 handleBook error:", error);
      alert("Something went wrong during booking. Check console for details.");
    }
  };

  return (
    <div className="mt-3">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ Razorpay script loaded");
          setIsRazorpayReady(true);
        }}
      />

      <h2 className="font-semibold mb-2">Select Car</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
        {CarsList.map((item, index) => (
          <div
            key={index}
            className={`m-2 p-2 border rounded-md hover:border-yellow-400 cursor-pointer ${
              index === selectedCar ? "border-yellow-400 border-[2px]" : "border-gray-300"
            }`}
            onClick={() => setSelectedCar(index)}
          >
            <img src={item.image} alt={item.name} width={75} height={90} className="w-full" />
            <h2 className="text-[12px] text-gray-500 font-medium">
              {item.name}
              {directionData?.routes?.length ? (
                <span className="float-right font-medium">₹{getCost(item.charges)}</span>
              ) : null}
            </h2>
          </div>
        ))}
      </div>

      {/* Book & Pay Button */}
      <button
        onClick={handleBook}
        disabled={!isRazorpayReady || selectedCar === undefined}
        className={`mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded ${
          !isRazorpayReady || selectedCar === undefined ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Book & Pay ₹{selectedCar !== undefined ? getCost(CarsList[selectedCar].charges) : "0.00"}
      </button>
    </div>
  );
};
