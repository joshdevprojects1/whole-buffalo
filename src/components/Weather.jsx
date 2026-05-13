import { useEffect, useState } from 'react'
import { SITE } from '../data'

// WMO weather code → { label, glyph }
const WEATHER = {
  0:  { label: 'clear sky',                  glyph: '☀' },
  1:  { label: 'mainly clear',               glyph: '☼' },
  2:  { label: 'partly cloudy',              glyph: '⛅' },
  3:  { label: 'overcast',                   glyph: '☁' },
  45: { label: 'fog',                        glyph: '〰' },
  48: { label: 'rime fog',                   glyph: '〰' },
  51: { label: 'light drizzle',              glyph: '‧' },
  53: { label: 'drizzle',                    glyph: '‧' },
  55: { label: 'dense drizzle',              glyph: '‧' },
  61: { label: 'light rain',                 glyph: '☂' },
  63: { label: 'rain',                       glyph: '☂' },
  65: { label: 'heavy rain',                 glyph: '☂' },
  66: { label: 'freezing rain',              glyph: '☂' },
  67: { label: 'heavy freezing rain',        glyph: '☂' },
  71: { label: 'light snow',                 glyph: '❄' },
  73: { label: 'snow',                       glyph: '❄' },
  75: { label: 'heavy snow',                 glyph: '❄' },
  77: { label: 'snow grains',                glyph: '❄' },
  80: { label: 'rain showers',               glyph: '☂' },
  81: { label: 'heavy rain showers',         glyph: '☂' },
  82: { label: 'violent rain showers',       glyph: '☂' },
  85: { label: 'snow showers',               glyph: '❄' },
  86: { label: 'heavy snow showers',         glyph: '❄' },
  95: { label: 'thunderstorm',               glyph: '⚡' },
  96: { label: 'thunderstorm w/ hail',       glyph: '⚡' },
  99: { label: 'severe thunderstorm',        glyph: '⚡' },
}

const CARDINALS = ['N','NE','E','SE','S','SW','W','NW']

function degToCardinal(deg) {
  return CARDINALS[Math.round(((deg % 360) / 45)) % 8]
}

function describe(code) {
  return WEATHER[code] ?? { label: 'unknown', glyph: '?' }
}

// Geolocate with a timeout; resolve with coords or null on any failure.
function getLocation(timeoutMs = 5000) {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) return resolve(null)
    let done = false
    const timer = setTimeout(() => { if (!done) { done = true; resolve(null) } }, timeoutMs)
    navigator.geolocation.getCurrentPosition(
      (pos) => { if (!done) { done = true; clearTimeout(timer); resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }) } },
      () => { if (!done) { done = true; clearTimeout(timer); resolve(null) } },
      { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 60 * 60 * 1000 },
    )
  })
}

async function reverseGeocode(lat, lng) {
  try {
    const r = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
    )
    if (!r.ok) return null
    const j = await r.json()
    const city = j.city || j.locality || j.localityInfo?.administrative?.[3]?.name
    const region = j.principalSubdivisionCode?.split('-')?.[1] || j.principalSubdivision
    if (city && region) return `${city}, ${region}`
    if (city) return city
    return j.countryName || null
  } catch { return null }
}

async function fetchWeather(lat, lng) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m` +
    `&temperature_unit=fahrenheit&wind_speed_unit=mph`
  const r = await fetch(url)
  if (!r.ok) throw new Error('weather fetch failed')
  return r.json()
}

export default function Weather() {
  const [state, setState] = useState({ status: 'loading', data: null, location: null, usingFallback: false })

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      const live = await getLocation()
      const usingFallback = !live
      const coords = live ?? SITE.fallbackLocation
      try {
        const [weather, name] = await Promise.all([
          fetchWeather(coords.latitude, coords.longitude),
          live ? reverseGeocode(coords.latitude, coords.longitude) : Promise.resolve(SITE.fallbackLocation.name),
        ])
        if (cancelled) return
        setState({
          status: 'ready',
          data: weather.current,
          location: name || `${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`,
          usingFallback,
        })
      } catch {
        if (cancelled) return
        setState((s) => ({ ...s, status: 'error', usingFallback }))
      }
    })()

    return () => { cancelled = true }
  }, [])

  if (state.status === 'loading') {
    return (
      <div className="weather weather-loading">
        <span className="weather-line">fetching local weather</span>
        <span className="weather-dots"><span/><span/><span/></span>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="weather weather-error">
        <span className="weather-line">unable to fetch weather.</span>
      </div>
    )
  }

  const d = state.data
  const desc = describe(d.weather_code)
  const temp = Math.round(d.temperature_2m)
  const feels = Math.round(d.apparent_temperature)
  const wind = Math.round(d.wind_speed_10m)
  const dir = degToCardinal(d.wind_direction_10m)
  const humidity = Math.round(d.relative_humidity_2m)

  return (
    <div className="weather">
      <div className="weather-main">
        <span className="weather-glyph" aria-hidden="true">{desc.glyph}</span>
        <span className="weather-temp">{temp}°F</span>
        <span className="weather-sep">·</span>
        <span className="weather-desc">{desc.label}</span>
      </div>
      <div className="weather-meta">
        <span>{state.location}</span>
        {state.usingFallback && <span className="weather-fallback">(fallback)</span>}
      </div>
      <div className="weather-meta weather-meta-row">
        <span>wind {wind}mph {dir}</span>
        <span className="weather-sep">·</span>
        <span>humidity {humidity}%</span>
        <span className="weather-sep">·</span>
        <span>feels {feels}°</span>
      </div>
    </div>
  )
}
