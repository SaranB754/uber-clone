
"use client";

import React, { useState, useContext } from "react";
import CarsList from "@/data/CarsList";
import { DirectionDataContext } from "@/context/DirectionDataContext";
import { SelectedCarAmountContext } from "@/context/SelectedCarAmountContext";
import { useRouter } from "next/navigation";

export const Cars = () => {
  const [selectedCar, setSelectedCar] = useState<number | undefined>();
  const { directionData } = useContext(DirectionDataContext);
  const { setCarAmount } = useContext(SelectedCarAmountContext);
  const router = useRouter();

  const getCost = (charges: number) => {
    if (!directionData || !directionData.routes || directionData.routes.length === 0) return "0.00";
    const distanceMiles = directionData.routes[0].distance * 0.000621371192;
    return (charges * distanceMiles).toFixed(2);
  };

  const handleBook = () => {
    if (selectedCar === undefined) {
      alert("Please select a car first!");
      return;
    }
    // calculate cost of selected car
    const cost = parseFloat(getCost(CarsList[selectedCar].charges));
    // store in context
    setCarAmount(cost);
    // move to payment page
    router.push("/payment");
  };

  return (
    <div className="mt-3">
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
              {directionData && directionData.routes ? (
                <span className="float-right font-medium">₹{getCost(item.charges)}</span>
              ) : null}
            </h2>
          </div>
        ))}
      </div>

      {/* Book Button */}
      
    </div>
  );
};
