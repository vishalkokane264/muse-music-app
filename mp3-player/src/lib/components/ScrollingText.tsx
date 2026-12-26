import { useEffect, useRef, useState } from 'react'

interface ScrollingTextProps {
  text: string
  enabled: boolean
}

export default function ScrollingText({ text, enabled }: ScrollingTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const textElement = textRef.current
    if (!enabled || !container || !textElement) {
      setOverflows(false)
      return
    }

    const measure = () => setOverflows(textElement.scrollWidth > container.clientWidth + 1)
    measure()
    if (typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    observer.observe(textElement)
    return () => observer.disconnect()
  }, [enabled, text])

  return (
    <span ref={containerRef} className={`scrolling-text ${overflows ? 'is-overflowing' : ''}`} title={text}>
      <span className="scrolling-text-flow" style={{ '--scroll-duration': `${Math.max(7, text.length / 5)}s` } as React.CSSProperties}>
        <span><span ref={textRef}>{text}</span></span>
        <span aria-hidden="true"><span>{text}</span></span>
      </span>
    </span>
  )
}
