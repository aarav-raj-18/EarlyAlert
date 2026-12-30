export default function Chip({
  label,
  selected = false,
  onClick,
  disabled = false,
  variant = 'default',
  name,
}) {
  const classes = ['chip']
  if (selected) classes.push('chip-selected')
  if (variant === 'emergency') classes.push('chip-emergency')

  return (
    <button
      type="button"
      name={name}
      className={classes.join(' ')}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
    >
      {selected && (
        <svg
          className="chip-icon"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.2 8.4L6.4 11.6L12.8 4.8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span>{label}</span>
    </button>
  )
}
