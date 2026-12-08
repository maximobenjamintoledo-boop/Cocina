export default function MaterialIcon({ name, filled = false, className = '' }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${filled ? 'icon-filled' : ''} ${className}`}>
      {name}
    </span>
  );
}
