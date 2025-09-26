"use client";

import React, { useState, useEffect, useRef, useContext } from "react";
import Map from "react-map-gl/mapbox";   // ✅ correct import
import "mapbox-gl/dist/mapbox-gl.css";
import Markers from "./Markers";
import { SourceCordiContext } from "@/context/SourceCordiContext";
import { DestinationCordiContext } from "@/context/DestinationCordiContext";
import { DirectionDataContext } from "@/context/DirectionDataContext";
import { MapBoxRoute } from "./MapBoxRoute";
import { DistanceTime } from "./DistanceTime";


const MAPBOX_DRIVING_ENDPOINT = "https://api.mapbox.com/directions/v5/mapbox/driving/";
const session_token = "3b0e6772-01db-454c-be67-e91fd166fcea";
type Location = {
  lng: number;
  lat: number;
};

const MapBoxMap = () => {
  const mapRef = useRef<any>(null);

  const [userLocation, setUserLocation] = useState<Location | null>(null);

  const { sourceCordinates } = useContext(SourceCordiContext);
  const { destinationCordinates, setDestinationCordinates } = useContext(DestinationCordiContext);
  const {directionData,setDirectionData}=useContext<any>(DirectionDataContext); // 

//Use to Fly to Source and Destination
  useEffect(() => {
    if (destinationCordinates) {
      mapRef.current?.flyTo({
        center: [destinationCordinates.lng, destinationCordinates.lat],
        duration: 2500,
      });
    }

    if(sourceCordinates && destinationCordinates){
      getDirectionRoute();
    }
  }, [destinationCordinates]);

  useEffect(() => {
    if (sourceCordinates) {
      mapRef.current?.flyTo({
        center: [sourceCordinates.lng, sourceCordinates.lat],
        duration: 2500,
      });
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lng: pos.coords.longitude,
            lat: pos.coords.latitude,
          });
        },
        (err) => {
          console.error("Error getting location:", err);
          // fallback: Bangalore (example)
          setUserLocation({ lng: 77.5946, lat: 12.9716 });
        }
      );
    } else {
      console.error("Geolocation not supported");
      setUserLocation({ lng: 77.5946, lat: 12.9716 });
    }
  }, [sourceCordinates]);



  const getDirectionRoute = async () => {
  try {
    const res = await fetch( 
      MAPBOX_DRIVING_ENDPOINT +
        sourceCordinates.lng + "," +
        sourceCordinates.lat + ";" +
        destinationCordinates.lng + "," +
        destinationCordinates.lat +
        "?overview=full&geometries=geojson" +
        "&access_token=" + process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      const msg = `Failed to fetch directions: ${res.statusText ?? res.status}`;
      
      return;
    }

    const result = await res.json();
    console.log("Directions API result:", result);
    setDirectionData(result);
  } catch (error) {
    console.error("Error fetching directions:", error);
  }
};


  return (
    <div className="p-5">
      <h2 className="text-[20px] font-semibold">Map</h2>
      <div className="rounded-lg overflow-hidden">
        {userLocation && (
          <Map
            ref={mapRef}
            mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}
            initialViewState={{
              longitude: userLocation.lng,
              latitude: userLocation.lat,
              zoom: 14,
            }}
            style={{ width: "100%", height: 450, borderRadius: 10 }}
            mapStyle="mapbox://styles/mapbox/streets-v11"
          >
           {directionData?.routes?.length > 0 ? (
             <MapBoxRoute coordinates={directionData.routes[0].geometry.coordinates} />
          ) : null}

            <Markers />
          </Map>
          
        )}
        
      </div>
      <div className="absolute bottom-[40px] z-20 right-[20px] hidden md:block bg-amber-400">
        <DistanceTime />

      </div>  
     
          
    </div>
    
  );
};

export default MapBoxMap;
