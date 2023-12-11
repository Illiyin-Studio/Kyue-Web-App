'use client'

import "./index.css"
import React from "react"
import { Wrapper } from "@googlemaps/react-wrapper"
import googleMapStyles from "@/google-map-styles.json"
import { isLatLngLiteral } from "@googlemaps/typescript-guards";
import { CustomEqualCreatorOptions, createCustomEqual } from "fast-equals";
import placeholderImage from '@/assets/images/placeholder.png'
import { SearchListResultItem } from "../types";


interface GoogleMapsWrapperProps {
  googleMapsAPIKey: string
  defaultCenter: google.maps.LatLngLiteral
  defaultZoom: number
  searchListResult?: SearchListResultItem[]
  children?: React.ReactNode
}

export const GoogleMapsWrapper = ({ googleMapsAPIKey, defaultCenter, defaultZoom, searchListResult, children }: GoogleMapsWrapperProps) => {
  const [clicks, setClicks] = React.useState<google.maps.LatLng[]>([]);
  const [zoom, setZoom] = React.useState(defaultZoom); // initial zoom
  const [center, setCenter] = React.useState<google.maps.LatLngLiteral>(defaultCenter);
  const [map, setMap] = React.useState<google.maps.Map>();

  const onClick = (e: google.maps.MapMouseEvent) => {
    // avoid directly mutating state
    setClicks([...clicks, e.latLng!]);
  };

  const onIdle = (m: google.maps.Map) => {
    setZoom(m.getZoom()!);
    setCenter(m.getCenter()!.toJSON());
  };


  return (
    <Wrapper apiKey={googleMapsAPIKey}>
      <Map
        map={map}
        setMap={setMap}
        styles={googleMapStyles}
        center={center}
        onClick={onClick}
        onIdle={onIdle}
        zoom={zoom}
        minZoom={5}
        mapTypeControl={false}
        streetViewControl={false}
        rotateControl={false}
        scaleControl={false}
        fullscreenControl={false}
        style={{ flexGrow: "1", height: "100%" }}
      >
        {!!children && children}

        {!!searchListResult?.length && searchListResult.map(({ uuid, company_name, profile_icon, address, latitude: lat, longitude: lng }) => (
          <Marker
            key={`map-marker-${uuid}`}
            map={map}
            markerDetails={{
              name: company_name,
              image: profile_icon,
              address: address
            }}
            icon={{
              url: '/images/icon/marker-default-icon.svg'
            }}
            position={{ lat: parseFloat(lat), lng: parseFloat(lng) }} />
        ))}
      </Map>
    </Wrapper>
  )
}


interface MapProps extends google.maps.MapOptions {
  map: google.maps.Map | undefined
  setMap: React.Dispatch<React.SetStateAction<google.maps.Map | undefined>>
  style: { [key: string]: string }
  onClick?: (e: google.maps.MapMouseEvent) => void
  onIdle?: (map: google.maps.Map) => void
  children?: React.ReactNode
}

const Map: React.FC<MapProps> = ({
  map,
  setMap,
  style,
  onClick,
  onIdle,
  children,
  ...options
}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (ref.current && !map) {
      setMap(new window.google.maps.Map(ref.current, {}));
    }

    if (map) {
      map.setOptions(options);
    }
  }, [ref, map]);


  // // because React does not do deep comparisons, a custom hook is used
  // // see discussion in https://github.com/googlemaps/js-samples/issues/946
  // useDeepCompareEffectForMaps(() => {
  //   if (map) {
  //     map.setOptions(options);
  //   }
  // }, [map, options]);

  React.useEffect(() => {
    if (map) {
      ["click", "idle"].forEach((eventName) =>
        google.maps.event.clearListeners(map, eventName)
      );

      if (onClick) {
        map.addListener("click", onClick);
      }

      if (onIdle) {
        map.addListener("idle", () => onIdle(map));
      }
    }
  }, [map, onClick, onIdle]);

  return (
    <>
      <div ref={ref} style={style} />
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          // set the map prop on the child component
          // @ts-ignore
          return React.cloneElement(child, { map });
        }
      })}
    </>
  );
};


interface MarkerProps extends google.maps.MarkerOptions {
  map?: google.maps.Map | undefined
  markerDetails?: {
    name: string
    image: any
    address: string
  }
}

export const Marker: React.FC<MarkerProps> = (options) => {
  const [marker, setMarker] = React.useState<google.maps.Marker>();

  React.useEffect(() => {
    if (!marker) {
      setMarker(new google.maps.Marker());
    }

    // remove marker from map on unmount
    return () => {
      if (marker) {
        marker.setMap(null);
      }
    };
  }, [marker]);

  React.useEffect(() => {
    if (marker) {
      marker.setOptions(options);
    }
  }, [marker, options]);

  React.useEffect(() => {
    if (!marker) return

    const { map, markerDetails } = options

    if (!map) return
    if (!markerDetails) return

    const infowindow = new google.maps.InfoWindow()

    const onMouseOver = () => {
      infowindow.open(map, marker)
      infowindow.setContent(`
        <div class="marker-details">
          <img class="marker-details__image" src="${markerDetails.image}"/>
          <div>
            <h4 class="marker-details__title">${markerDetails.name}</h4>
            <p class="marker-details__desc">${markerDetails.address}</p>
          </div>
        </div>
      `)
    }

    const onMouseOut = () => {
      infowindow.close()
    }

    marker.addListener('mouseover', onMouseOver)
    marker.addListener('mouseout', onMouseOut)
  }, [marker, options])

  return null;
};



// // Define a function to check if an object is a LatLng instance
// function isLatLng(obj: any): obj is google.maps.LatLng {
//   return obj instanceof google.maps.LatLng;
// }

// // Define the logic for LatLng comparison
// function areLatLngEqual(a: any, b: any): boolean {
//   if (isLatLng(a) && isLatLng(b)) {
//     return a.equals(b);
//   }
//   return false;
// }

// // Extend the CustomEqualCreatorOptions interface
// interface CustomEqualOptionsWithShouldUseEquals<T> extends CustomEqualCreatorOptions<T> {
//   shouldUseEquals?: (a: any, b: any) => boolean;
// }

// // Create the CustomEqualOptions object with shouldUseEquals
// const deepCompareEqualsForMaps: CustomEqualOptionsWithShouldUseEquals<any> = {
//   shouldUseEquals: (a, b) => areLatLngEqual(a, b),
// };

// // Create the custom equal function
// const customEqualForMaps = createCustomEqual(deepCompareEqualsForMaps);

// function useDeepCompareMemoize(value: any) {
//   const ref = React.useRef<any>();

//   if (!customEqualForMaps(value, ref.current)) {
//     ref.current = value;
//   }

//   return ref.current;
// }

// function useDeepCompareEffectForMaps(
//   callback: React.EffectCallback,
//   dependencies: any[]
// ) {
//   React.useEffect(callback, dependencies.map(useDeepCompareMemoize));
// }