import React from "react";
import { Layer, Source } from "react-map-gl/mapbox";

export const MapBoxRoute = (props: any) => {
  return (
    <Source
      id="route"
      type="geojson"
      data={{
        type: "Feature",
        properties: {},
        geometry: {
          type: "LineString",
          coordinates: props.coordinates || [], // fallback
        },
      }}
    >
      <Layer
        id="route-line"
        type="line"
        layout={{
          "line-join": "round",
          "line-cap": "round",
        }}
        paint={{
          "line-color": "#0462d4",
          "line-width": 4,
        }}
      />
    </Source>
  );
};
