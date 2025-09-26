"use client"
import Booking from "@/components/Booking/Booking";
import MapBoxMap from "@/components/Map/MapBoxMap";
import { SourceCordiContext } from "@/context/SourceCordiContext";
import { UserLocationContext } from "@/context/UserLocationContext";
import { DestinationCordiContext } from "@/context/DestinationCordiContext";
import { useState,useEffect } from "react";
import { DirectionDataContext } from "@/context/DirectionDataContext";
import { SelectedCarAmountContext } from "@/context/SelectedCarAmountContext";
import FeaturePanel from '@/components/FeaturePanel/FeaturePanel';

interface LocationType {
  lat: number;
  lng: number;
}

export default function Home() {
  const [userLocation,setUserLocation]=useState<LocationType | undefined>();
  const [sourceCordinates,setSourceCordinates] = useState<any>([])
    const [destinationCordinates,setDestinationCordinates] = useState<any>([])
    const [directionData,setDirectionData]=useState<any>([])
    const[carAmount,setCarAmount] = useState<any>([]);

  useEffect(()=>{
    getUserLocation();
  },[])
  const getUserLocation=()=>{
    navigator.geolocation.getCurrentPosition(function(pos){
      setUserLocation({
        lat:pos.coords.latitude,
        lng:pos.coords.longitude
      })
    })
  }
  return (
      <UserLocationContext.Provider value={{userLocation, setUserLocation}}>
      <SourceCordiContext.Provider value={{sourceCordinates,setSourceCordinates}}>
      <DestinationCordiContext.Provider value={{destinationCordinates,setDestinationCordinates}}>
        <DirectionDataContext.Provider value={{directionData,setDirectionData}}>
          <SelectedCarAmountContext.Provider value={{carAmount,setCarAmount}}>
        <div className="grid grid-cols-1 md:grid-cols-3 ">

  <div className="">
    <Booking />
  </div>
<div className="col-span-2 relative">
  <MapBoxMap />
  {/* <div className="flex justify-center mt-4 w-full"> */}
  <div className="">
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-[80%] h-screen md:h-[10%] ">
    <FeaturePanel />
  </div>
  </div>
    
  </div>
</div>
{/* </div> */}
  
  
      
 </SelectedCarAmountContext.Provider>     
</DirectionDataContext.Provider>    
</DestinationCordiContext.Provider>
</SourceCordiContext.Provider>
</UserLocationContext.Provider>

   
  );
}
