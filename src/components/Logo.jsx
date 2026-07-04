// Cloud Tech brand logo — inline SVG cloud mark + wordmark
export default function Logo({ size = 'md', iconOnly = false }) {
  return (
    <span className={`ct-logo ct-logo--${size}`}>
      <svg
        className="ct-logo__mark"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--green)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.5 19H9a7 7 0 116.71-9h1.79a4.5 4.5 0 110 9z" />
      </svg>
      {!iconOnly && <span className="ct-logo__text">Cloud&nbsp;Tech</span>}
    </span>
  )
}
