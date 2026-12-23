import { useEffect, useRef, useState } from 'react'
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

// Two decimals is about 1 km: enough for weather, and it keeps the visitor's
// exact position from ever leaving the browser.
function roundCoord(n) {
  return Number(n.toFixed(2))
}

// Geolocate with a timeout; resolve with coords or null on any failure.
function getLocation(timeoutMs = 5000) {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) return resolve(null)
    let done = false
    const timer = setTimeout(() => { if (!done) { done = true; resolve(null) } }, timeoutMs)
    navigator.geolocation.getCurrentPosition(
      (pos) => { if (!done) { done = true; clearTimeout(timer); resolve({ latitude: roundCoord(pos.coords.latitude), longitude: roundCoord(pos.coords.longitude) }) } },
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

async function loadWeather(coords, knownName) {
  const [weather, name] = await Promise.all([
    fetchWeather(coords.latitude, coords.longitude),
    knownName ?? reverseGeocode(coords.latitude, coords.longitude),
  ])
  return {
    data: weather.current,
    location: name || `${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`,
  }
}

export default function Weather() {
  const [state, setState] = useState({ status: 'loading', data: null, location: null })
  // 'idle' | 'locating' | 'done' | 'failed'
  const [locate, setLocate] = useState('idle')
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    let cancelled = false

    loadWeather(SITE.fallbackLocation, SITE.fallbackLocation.name)
      .then((next) => {
        // Don't overwrite local weather the visitor asked for in the meantime.
        if (!cancelled) setState((s) => (s.status === 'ready' ? s : { status: 'ready', ...next }))
      })
      .catch(() => {
        if (!cancelled) setState((s) => (s.status === 'ready' ? s : { ...s, status: 'error' }))
      })

    return () => {
      cancelled = true
      mounted.current = false
    }
  }, [])

  // Only runs on a click, so the browser never asks for location on page load.
  async function showLocalWeather() {
    setLocate('locating')
    try {
      const coords = await getLocation()
      if (!coords) throw new Error('location unavailable')
      const next = await loadWeather(coords)
      if (!mounted.current) return
      setState({ status: 'ready', ...next })
      setLocate('done')
    } catch {
      if (mounted.current) setLocate('failed')
    }
  }

  return (
    <div className="weather">
      <Conditions state={state} />
      {locate !== 'done' && (
        <div className="weather-locate">
          <button type="button" onClick={showLocalWeather} disabled={locate === 'locating'}>
            {locate === 'locating' ? 'locating…' : 'use my location'}
          </button>
          <span role="status">
            {locate === 'failed'
              ? "couldn't get weather for your location."
              : 'sends your approximate location (about 1 km) to open-meteo and bigdatacloud.'}
          </span>
        </div>
      )}
    </div>
  )
}

function Conditions({ state }) {
  if (state.status === 'loading') {
    return (
      <div className="weather-loading">
        <span className="weather-line">fetching weather</span>
        <span className="weather-dots"><span/><span/><span/></span>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="weather-error">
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
    <>
      <div className="weather-main">
        <span className="weather-glyph" aria-hidden="true">{desc.glyph}</span>
        <span className="weather-temp">{temp}°F</span>
        <span className="weather-sep">·</span>
        <span className="weather-desc">{desc.label}</span>
      </div>
      <div className="weather-meta">
        <span>{state.location}</span>
      </div>
      <div className="weather-meta weather-meta-row">
        <span>wind {wind}mph {dir}</span>
        <span className="weather-sep">·</span>
        <span>humidity {humidity}%</span>
        <span className="weather-sep">·</span>
        <span>feels {feels}°</span>
      </div>
    </>
  )
}
