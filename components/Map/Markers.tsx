import React, { useContext } from "react";
import { Marker } from "react-map-gl/mapbox";
import { UserLocationContext } from "../../context/UserLocationContext";
import { SourceCordiContext } from "@/context/SourceCordiContext";
import { DestinationCordiContext } from "@/context/DestinationCordiContext";

function Markers() {
  const { userLocation } = useContext(UserLocationContext);
  const { sourceCordinates } = useContext(SourceCordiContext);
  const { destinationCordinates } = useContext(DestinationCordiContext);

  return (
    <div>
      {/* User Marker */}
      {userLocation?.lat && userLocation?.lng && (
        <Marker longitude={userLocation.lng} latitude={userLocation.lat} anchor="bottom">
          <img src="./location-pin.png" alt="pin" className="w-10 h-10" />
        </Marker>
      )}

      {/* Source Marker */}
      {sourceCordinates?.lat && sourceCordinates?.lng && (
        <Marker longitude={sourceCordinates.lng} latitude={sourceCordinates.lat} anchor="bottom">
          <img src="./location-pin.png" alt="pin" className="w-10 h-10" />
        </Marker>
      )}

      {/* Destination Marker */}
      {destinationCordinates?.lat && destinationCordinates?.lng && (
        <Marker
          longitude={destinationCordinates.lng}
          latitude={destinationCordinates.lat}
          anchor="bottom"
        >
          <img src="./location-pin.png" alt="pin" className="w-10 h-10" />
        </Marker>
      )}
    </div>
  );
}

export default Markers;
