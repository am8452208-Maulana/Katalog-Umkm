interface StatusBadgeProps {
  label: string;
  variant: 'success' | 'warning' | 'danger' | 'neutral';
}

export default function StatusBadge({
  label,
  variant,
}: StatusBadgeProps) {
  return (
    <span className={`status-badge badge-${variant}`}>
      {label}
    </span>
  );
}