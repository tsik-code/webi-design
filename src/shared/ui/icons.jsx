function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
      {children}
    </svg>
  )
}

export function IconHome() {
  return (
    <Icon>
      <path d="M4 10.5 L12 4 L20 10.5 V20 H14.5 V14 H9.5 V20 H4 Z" fill="currentColor" />
    </Icon>
  )
}

export function IconHistory() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8 V12.5 L15 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </Icon>
  )
}

export function IconLike() {
  return (
    <Icon>
      <path
        d="M8 11 V20 H5.5 V11 H8 Z M9.5 11 L12.2 4.5 C12.6 3.6 13.6 3.2 14.4 3.6 C15.2 4 15.4 5 15 5.8 L14.2 8 H19 C19.8 8 20.4 8.7 20.3 9.5 L19.4 16.5 C19.2 17.6 18.3 18.4 17.2 18.4 H9.5 V11 Z"
        fill="currentColor"
      />
    </Icon>
  )
}

export function IconMenu() {
  return (
    <Icon>
      <path d="M4 7 H20 M4 12 H20 M4 17 H20" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </Icon>
  )
}
