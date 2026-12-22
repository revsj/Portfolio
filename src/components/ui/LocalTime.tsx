import { site } from '../../content/site'
import { useLocalTime } from '../../hooks/useLocalTime'

/** Live clock in Revo's time zone (Asia/Manila). */
export function LocalTime({ className }: { className?: string }) {
  const time = useLocalTime(site.timezone)
  return (
    <span className={className} aria-label={`Local time in ${site.location}: ${time}`}>
      {time}
    </span>
  )
}
