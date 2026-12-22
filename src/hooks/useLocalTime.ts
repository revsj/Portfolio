import { useCallback, useEffect, useState } from 'react'

/** Current time in the given IANA time zone, e.g. "14:32". */
export function useLocalTime(timeZone: string): string {
  const format = useCallback(
    () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
      }).format(new Date()),
    [timeZone],
  )

  const [time, setTime] = useState(format)

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 15_000)
    return () => window.clearInterval(id)
  }, [format])

  return time
}
