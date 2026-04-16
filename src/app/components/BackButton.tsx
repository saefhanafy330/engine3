import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  to?: string;
  label?: string;
}

export function BackButton({ to, label = 'Back' }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 px-4 py-2 transition-all duration-300 mb-6"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--bg-border)',
        color: 'var(--white-muted)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        letterSpacing: '0.05em',
        textTransform: 'uppercase'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--orange-accent)';
        e.currentTarget.style.color = 'var(--orange-accent)';
        e.currentTarget.style.transform = 'translateX(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--bg-border)';
        e.currentTarget.style.color = 'var(--white-muted)';
        e.currentTarget.style.transform = 'translateX(0)';
      }}
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </button>
  );
}
