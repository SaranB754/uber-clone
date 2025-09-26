"use client";

import { DestinationCordiContext } from "@/context/DestinationCordiContext";
import { SourceCordiContext } from "@/context/SourceCordiContext";
import { UserLocationContext } from "@/context/UserLocationContext";
import React, { useState, useEffect, useCallback, useContext } from "react";
import { v4 as uuidv4 } from "uuid";

const MAPBOX_RETRIVE_URL = "https://api.mapbox.com/search/searchbox/v1/retrieve/";

type Suggestion = {
  full_address: string;
  mapbox_id: string;
};

function AutocompleteAddress() {
  const [source, setSource] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [activeField, setActiveField] = useState<"source" | "destination" | null>(null);
  const [addressList, setAddressList] = useState<{ suggestions: Suggestion[] }>({ suggestions: [] });

  // generate one session token per user session
  const [sessionToken] = useState(uuidv4());
  const { setSourceCordinates } = useContext(SourceCordiContext);
  const { setDestinationCordinates } = useContext(DestinationCordiContext);

  const getAddressList = useCallback(async (query: string) => {
    if (!query) return;
    try {
      const res = await fetch(`/api/search-address?q=${query}`, {
        headers: { "Content-Type": "application/json" },
      });
      const result = await res.json();
      setAddressList(result.searchResult);
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  }, []);

  useEffect(() => {
    if (!activeField) return;

    const delayDebounceFn = setTimeout(() => {
      if (activeField === "source" && source) {
        getAddressList(source);
      } else if (activeField === "destination" && destination) {
        getAddressList(destination);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [source, destination, activeField, getAddressList]);

  const onSourceAddressClick = async (item: Suggestion) => {
    setSource(item.full_address);
    setAddressList({ suggestions: [] });

    try {
      const res = await fetch(
        `${MAPBOX_RETRIVE_URL}${item.mapbox_id}?session_token=${sessionToken}&access_token=${process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}`
      );
      const result = await res.json();
      setSourceCordinates({
        lng: result.features[0].geometry.coordinates[0],
        lat: result.features[0].geometry.coordinates[1],
      });
    } catch (error) {
      console.error("Error retrieving source address:", error);
    }
  };

  const onDestinationAddressClick = async (item: Suggestion) => {
    setDestination(item.full_address);
    setAddressList({ suggestions: [] });

    try {
      const res = await fetch(
        `${MAPBOX_RETRIVE_URL}${item.mapbox_id}?session_token=${sessionToken}&access_token=${process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}`
      );
      const result = await res.json();
      setDestinationCordinates({
        lng: result.features[0].geometry.coordinates[0],
        lat: result.features[0].geometry.coordinates[1],
      });
    } catch (error) {
      console.error("Error retrieving destination address:", error);
    }
  };

return (
  <div className="">
    <h2 className="text-lg font-semibold mb-4">Get a ride</h2>

    {/* Pickup Field */}
    <div className="mb-3">
      <input type="text"
        placeholder="Pickup Location"
        className="w-full p-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400"
        value={source}
        onFocus={() => setActiveField("source")}
        onChange={(e) => setSource(e.target.value)}
      />
      {addressList?.suggestions?.length > 0 && activeField === "source" && (
        <div className="shadow-md p-2 rounded-xl absolute w-full bg-white z-10">
          {addressList.suggestions.map((item, index) => (
            <h2
              key={index}
              className="p-2 hover:bg-gray-100 cursor-pointer rounded-md"
              onMouseDown={() => onSourceAddressClick(item)}
            >
              {item.full_address}
            </h2>
          ))}
        </div>
      )}
    </div>

    {/* Dropoff Field */}
    <div className="mb-3">
      <input type="text" placeholder="Dropoff Location" className="w-full p-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400" 
        value={destination ?? ""}
        onFocus={() => setActiveField("destination")}
        onChange={(e) => setDestination(e.target.value ?? "")}
      />
      {addressList?.suggestions?.length > 0 && activeField === "destination" && (
        <div className="shadow-md p-2 rounded-xl absolute w-full bg-white z-10">
          {addressList.suggestions.map((item, index) => (
            <h2
              key={index}
              className="p-2 hover:bg-gray-100 cursor-pointer rounded-md"
              onMouseDown={() => onDestinationAddressClick(item)}
            >
              {item.full_address}
            </h2>
          ))}
        </div>
      )}
    </div>

    {/* Search Button */}
    <button className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition">
      Search
    </button>
  </div>
);
}
 export default AutocompleteAddress;
