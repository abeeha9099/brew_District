import { useEffect, useState } from 'react'
import { business } from '../data/business'

const karachiTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function computeStatus() {
  const parts = karachiTime.formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const now = h * 60 + m
  const { openMinutes, closeMinutes } = business.hours
  // Hours run past midnight (8 AM → 1 AM), so "open" wraps around.
  const isOpen = now >= openMinutes || now < closeMinutes
  return {
    isOpen,
    label: isOpen ? 'Open now' : 'Closed now',
    detail: isOpen ? `until ${business.hours.closes.replace(':00', '')}` : `opens ${business.hours.opens.replace(':00', '')}`,
  }
}

/** Live open/closed state in Pakistan time, based on the listed hours. */
export function useOpenStatus() {
  const [status, setStatus] = useState(computeStatus)

  useEffect(() => {
    const id = setInterval(() => setStatus(computeStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  return status
}
