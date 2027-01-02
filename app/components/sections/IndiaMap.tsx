'use client'
import { useState, useEffect } from 'react'
import India from '@react-map/india'

const CITIES = [
  { name: 'Delhi', lat: 28.61, lon: 77.21, side: 'right' },
  { name: 'Kota', lat: 25.21, lon: 75.86, side: 'right' },
  { name: 'Guwahati', lat: 26.14, lon: 91.74, side: 'top' },
  { name: 'Kolkata', lat: 22.57, lon: 88.36, side: 'right' },
  { name: 'Bhubaneswar', lat: 20.3, lon: 85.82, side: 'right' },
  { name: 'Raipur', lat: 21.25, lon: 81.63, side: 'top' },
  { name: 'Kachchh', lat: 23.25, lon: 69.67, side: 'left' },
  { name: 'Gandhidham', lat: 23.08, lon: 70.13, side: 'bottom' },
  { name: 'Junagadh', lat: 21.52, lon: 70.46, side: 'left' },
  { name: 'Ahmedabad', lat: 23.02, lon: 72.57, side: 'right', dy: -6 },
  { name: 'Vadodara', lat: 22.31, lon: 73.18, side: 'right' },
  { name: 'Ankleshwar', lat: 21.63, lon: 73.0, side: 'right', dy: 6 },
  { name: 'Vapi', lat: 20.37, lon: 72.9, side: 'left' },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, side: 'left' },
  { name: 'Aurangabad', lat: 19.88, lon: 75.34, side: 'right' },
  { name: 'Pune', lat: 18.52, lon: 73.86, side: 'right' },
  { name: 'Sangli', lat: 16.85, lon: 74.58, side: 'right' },
  { name: 'Goa', lat: 15.49, lon: 73.83, side: 'left' },
  { name: 'Hyderabad', lat: 17.39, lon: 78.49, side: 'right' },
  { name: 'Bangalore', lat: 12.97, lon: 77.59, side: 'left' },
  { name: 'Chennai', lat: 13.08, lon: 80.27, side: 'right' },
  { name: 'Thrissur', lat: 10.53, lon: 76.21, side: 'left' },
] as const

const toMapPosition = (lat: number, lon: number) => ({
  left: `${(lon - 68.16) * 3.419}%`,
  top: `${95.64 - (lat - 8.08) * 3.3}%`,
})

const LABEL_POSITION = {
  top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 4 },
  bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 4 },
  left: { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: 6 },
  right: { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: 6 },
} as const

export default function IndiaMap() {
  const [activeCity, setActiveCity] = useState<string | null>(null)
  // The map library renders at a literal pixel width (no intrinsic
  // responsiveness), so it's resized via its own `size` prop rather than
  // fought with CSS — keeps the percentage-based city markers aligned.
  const [mapSize, setMapSize] = useState(800)

  const showAllLabels = mapSize === 800

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setMapSize(w < 640 ? 320 : w < 1024 ? 560 : 800)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <section
      id="india-map"
      style={{
        background: '#000',
        color: '#fff',
        padding: '10rem 5.6rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Section Title */}
        <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 4vw, 5rem)',
              fontWeight: 600,
              letterSpacing: '0.05em',
              marginBottom: '1.5rem',
            }}
          >
            The Map Of Our Work
          </h2>
          <p
            style={{
              fontSize: 'clamp(1.2rem, 1.5vw, 1.6rem)',
              color: 'rgba(255,255,255,0.6)',
              letterSpacing: '0.05em',
            }}
          >
            Across India, we&apos;ve helped real estate projects find their position, voice and
            market presence. Different cities. Different challenges. One standard of work.
          </p>
        </div>

        {/* Map Container with City Markers */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: mapSize,
            margin: '0 auto 6rem',
          }}
        >
          {/* India Map - No interaction */}
          <India
            type="select-single"
            size={mapSize}
            mapColor="#1a1a1a"
            strokeColor="rgba(255,255,255,0.1)"
            strokeWidth={1}
            hoverColor="#1a1a1a"
            selectColor="#1a1a1a"
            disableClick={true}
            disableHover={true}
            hints={false}
          />

          {/* City Markers Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
            }}
          >
            {CITIES.map((city) => {
              const isActive = activeCity === city.name
              return (
                <div
                  key={city.name}
                  style={{
                    position: 'absolute',
                    ...toMapPosition(city.lat, city.lon),
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'auto',
                    zIndex: isActive ? 10 : 5,
                  }}
                  onMouseEnter={() => setActiveCity(city.name)}
                  onMouseLeave={() => setActiveCity(null)}
                  onClick={() => setActiveCity(isActive ? null : city.name)}
                >
                  {/* Dot Marker */}
                  <div
                    style={{
                      width: isActive ? '12px' : '8px',
                      height: isActive ? '12px' : '8px',
                      borderRadius: '50%',
                      background: isActive ? '#000' : '#fff',
                      border: '2px solid rgba(255,255,255,0.9)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: isActive
                        ? '0 0 20px rgba(255,255,255,0.7)'
                        : '0 0 10px rgba(255,255,255,0.4)',
                    }}
                  />

                  {(showAllLabels || isActive) && (
                    <div
                      className="india-city-label"
                      style={{
                        position: 'absolute',
                        ...LABEL_POSITION[city.side],
                        ...('dy' in city && { marginTop: city.dy }),
                        background: isActive ? '#fff' : 'rgba(0,0,0,0.85)',
                        color: isActive ? '#000' : '#fff',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        border: `1px solid ${isActive ? '#fff' : 'rgba(255,255,255,0.2)'}`,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        letterSpacing: '0.03em',
                        lineHeight: 1.3,
                        whiteSpace: 'nowrap',
                        pointerEvents: 'none',
                        transition: 'background 0.3s ease, color 0.3s ease',
                      }}
                    >
                      {city.name}
                    </div>
                  )}

                  {/* Pulse Animation */}
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: '#fff',
                        opacity: 0,
                        animation: 'pulse 2s infinite',
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {!showAllLabels && (
          <ul
            style={{
              display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.8rem 1.6rem',
              listStyle: 'none', padding: 0, margin: 0,
              fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)',
            }}
          >
            {CITIES.map((city) => (
              <li key={city.name}>{city.name}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Pulse Animation Keyframes */}
      <style>{`
        @keyframes pulse {
          0% {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
          }
        }

        @media (max-width: 768px) {
          #india-map {
            padding: 6rem 2.4rem !important;
          }
        }

        @media (max-width: 640px) {
          #india-map {
            padding: 6rem 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
