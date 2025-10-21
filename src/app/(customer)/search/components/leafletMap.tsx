'use client'

import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { SearchListResultItem } from '../types'
import Image from 'next/image'

if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  })
}

const createUserLocationIcon = () => {
  if (typeof window === 'undefined') return undefined

  return new L.Icon({
    iconUrl: '/images/icon/marker-circle-icon.svg',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  })
}

const createVenueIcon = () => {
  if (typeof window === 'undefined') return undefined

  return new L.Icon({
    iconUrl: '/images/icon/marker-default-icon.svg',
    iconSize: [32, 41],
    iconAnchor: [16, 41],
    popupAnchor: [0, -34],
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    shadowSize: [41, 41]
  })
}

interface MapControllerProps {
  center: { lat: number; lng: number }
  zoom: number
}

function MapController({ center, zoom }: MapControllerProps) {
  const map = useMap()

  useEffect(() => {
    map.setView([center.lat, center.lng], zoom)
  }, [center.lat, center.lng, zoom, map])

  return null
}

interface LeafletMapProps {
  defaultCenter: { lat: number; lng: number }
  defaultZoom?: number
  searchListResult: SearchListResultItem[]
  userLocation: { lat: number; lng: number }
}

const LeafletMap = ({
  defaultCenter,
  defaultZoom = 12,
  searchListResult,
  userLocation
}: LeafletMapProps) => {
  const [mapCenter] = useState(defaultCenter)
  const [mapZoom] = useState(defaultZoom)
  const [userIcon, setUserIcon] = useState<L.Icon | undefined>()
  const [venueIcon, setVenueIcon] = useState<L.Icon | undefined>()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    // Ensure we're on client side
    setIsClient(true)
    // Initialize icons on client side only
    setUserIcon(createUserLocationIcon())
    setVenueIcon(createVenueIcon())
  }, [])

  if (!isClient || !userIcon || !venueIcon) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f5f5',
        color: '#666',
        fontSize: '16px'
      }}>
        Loading map...
      </div>
    )
  }

  return (
    <MapContainer
      key={`map-${mapCenter.lat}-${mapCenter.lng}`} // Add unique key
      center={[mapCenter.lat, mapCenter.lng]}
      zoom={mapZoom}
      style={{ width: '100%', height: '100%' }}
      zoomControl={true}
      scrollWheelZoom={true}
    >

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />

      <MapController center={mapCenter} zoom={mapZoom} />

      <Marker
        position={[userLocation.lat, userLocation.lng]}
        icon={userIcon}
      >
        <Popup>
          <div style={{ textAlign: 'center' }}>
            <strong>Your Location</strong>
          </div>
        </Popup>
      </Marker>

      {searchListResult.map((item, index) => {
        if (!item.latitude || !item.longitude) return null

        return (
          <Marker
            key={`venue-marker-${item.uuid || index}`}
            position={[parseFloat(item.latitude.toString()), parseFloat(item.longitude.toString())]}
            icon={venueIcon}
          >
            <Popup maxWidth={250}>
              <div style={{ minWidth: '200px' }}>
                {item.profile_icon && (
                  <div style={{ marginBottom: '10px' }}>
                    <Image
                      src={item.profile_icon}
                      alt={item.company_name}
                      width={200}
                      height={120}
                      style={{
                        width: '100%',
                        height: 'auto',
                        borderRadius: '8px',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                )}
                <strong style={{ fontSize: '14px', display: 'block', marginBottom: '5px' }}>
                  {item.company_name}
                </strong>
                {item.address && (
                  <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>
                    📍 {item.address}
                  </p>
                )}
                <p style={{ margin: '5px 0', fontSize: '12px' }}>
                  ⭐ {item.star_rating || 'Unrated'}
                </p>
                <p style={{ margin: '5px 0', fontSize: '12px' }}>
                  🚗 {item.distance ? parseFloat((item.distance || 0).toFixed(2)) + ' miles' : 'Unknown'}
                </p>
                <a
                  href={`/salon/${item.uuid}`}
                  style={{
                    display: 'inline-block',
                    marginTop: '8px',
                    padding: '8px 16px',
                    background: '#162238',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textAlign: 'center',
                    width: '100%'
                  }}
                >
                  View Details →
                </a>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}

export default LeafletMap
