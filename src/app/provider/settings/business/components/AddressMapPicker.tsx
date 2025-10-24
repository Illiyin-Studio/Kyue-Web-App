'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './AddressMapPicker.module.scss'

// Fix Leaflet default icon issue
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  })
}

interface AddressMapPickerProps {
  isOpen: boolean
  onClose: () => void
  onSelectLocation: (data: {
    address: string
    latitude: number
    longitude: number
    city: string
    postcode: string
    countryCode: string
  }) => void
  initialPosition?: { lat: number; lng: number }
  currentAddress?: string
}

// Component to handle map clicks and marker dragging
function LocationMarker({
  position,
  onPositionChange
}: {
  position: { lat: number; lng: number }
  onPositionChange: (lat: number, lng: number) => void
}) {
  const [markerPosition, setMarkerPosition] = useState(position)

  useEffect(() => {
    setMarkerPosition(position)
  }, [position])

  const map = useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      setMarkerPosition({ lat, lng })
      onPositionChange(lat, lng)
    },
  })

  useEffect(() => {
    map.setView([markerPosition.lat, markerPosition.lng], map.getZoom())
  }, [markerPosition, map])

  return (
    <Marker
      position={[markerPosition.lat, markerPosition.lng]}
      draggable={true}
      eventHandlers={{
        dragend: (e) => {
          const marker = e.target
          const position = marker.getLatLng()
          setMarkerPosition({ lat: position.lat, lng: position.lng })
          onPositionChange(position.lat, position.lng)
        },
      }}
    />
  )
}

const AddressMapPicker: React.FC<AddressMapPickerProps> = ({
  isOpen,
  onClose,
  onSelectLocation,
  initialPosition = { lat: -7.9666, lng: 112.6326 }, // Default: Malang
  currentAddress = ''
}) => {
  const [position, setPosition] = useState(initialPosition)
  const [address, setAddress] = useState(currentAddress)
  const [isLoading, setIsLoading] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (isOpen && currentAddress) {
      setAddress(currentAddress)
    }
  }, [isOpen, currentAddress])

  // Reverse geocoding to get address from coordinates
  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    setIsLoading(true)
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`
      )
      const data = await response.json()

      if (data && data.display_name) {
        setAddress(data.display_name)
        return {
          address: data.display_name,
          city: data.address.city || data.address.town || data.address.village || '',
          postcode: data.address.postcode || '',
          countryCode: data.address.country_code?.toUpperCase() || ''
        }
      }
    } catch (error) {
      console.error('Reverse geocoding error:', error)
    } finally {
      setIsLoading(false)
    }
    return null
  }, [])

  const handlePositionChange = async (lat: number, lng: number) => {
    setPosition({ lat, lng })
    await reverseGeocode(lat, lng)
  }

  const handleConfirm = async () => {
    setIsLoading(true)
    const locationData = await reverseGeocode(position.lat, position.lng)

    if (locationData) {
      onSelectLocation({
        ...locationData,
        latitude: position.lat,
        longitude: position.lng
      })
    }

    setIsLoading(false)
    onClose()
  }

  // Get current location
  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setPosition({ lat: latitude, lng: longitude })
          await reverseGeocode(latitude, longitude)
        },
        (error) => {
          console.error('Error getting location:', error)
          setIsLoading(false)
          alert('Unable to get your current location. Please ensure location permissions are enabled.')
        }
      )
    } else {
      alert('Geolocation is not supported by your browser.')
    }
  }

  if (!isOpen) return null
  if (!isClient) return null

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3>Select Business Location</h3>
          <button
            onClick={onClose}
            className={styles.closeButton}
            disabled={isLoading}
          >
            ×
          </button>
        </div>

        <div className={styles.toolbar}>
          <button
            onClick={handleGetCurrentLocation}
            className={styles.locationButton}
            disabled={isLoading}
          >
            Use Current Location
          </button>
          <p className={styles.instruction}>
            Click on the map or drag the marker to select your business location
          </p>
        </div>

        <div className={styles.mapContainer}>
          <MapContainer
            center={[position.lat, position.lng]}
            zoom={15}
            style={{ width: '100%', height: '100%' }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker
              position={position}
              onPositionChange={handlePositionChange}
            />
          </MapContainer>
        </div>

        <div className={styles.addressPreview}>
          <label>Selected Address:</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address will appear here..."
            rows={3}
            disabled={isLoading}
          />
          <p className={styles.coordinates}>
            Coordinates: {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
          </p>
        </div>

        <div className={styles.footer}>
          <button
            onClick={onClose}
            className={styles.cancelButton}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className={styles.confirmButton}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Confirm Location'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddressMapPicker
