import { useEffect, useRef } from 'react'

/**
 * Bidirectional scroll reveal.
 * - Adds 'in' when element enters viewport (scrolling down)
 * - Removes 'in' when element leaves viewport (scrolling up)
 *   so it re-animates on the way back down.
 */
export function useReveal(delayClass = '') {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (delayClass) el.classList.add(delayClass)

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in')
        } else {
          // Reset when scrolled back above — re-animates on scroll down
          el.classList.remove('in')
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delayClass])

  return ref
}
