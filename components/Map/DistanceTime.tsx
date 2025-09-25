import React, { useContext } from "react";
import { DirectionDataContext } from "@/context/DirectionDataContext";

export const DistanceTime = () => {
  const { directionData } = useContext<any>(DirectionDataContext);

  // If no data, return null
  if (!directionData?.routes || directionData.routes.length === 0) return null;

  const distanceMiles = (directionData.routes[0].distance * 0.000621371192).toFixed(2);
  const durationMin = (directionData.routes[0].duration / 60).toFixed(2);

  return (
    <div className="bg-yellow-100 text-black text-sm px-4 py-2 rounded-md shadow-md opacity-90">
      <h2>
        Distance: <span className="font-bold">{distanceMiles} Miles</span> | 
        Duration: <span className="font-bold">{durationMin} Min</span>
      </h2>
    </div>
  );
};
