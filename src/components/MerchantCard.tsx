import type { Merchant } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import StatusBadge from './StatusBadge';
import RatingLabel from './RatingLabel';

interface MerchantCardProps {
  merchant: Merchant;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export default function MerchantCard({
  merchant,
  isFavorite,
  onToggleFavorite,
}: MerchantCardProps) {
  const tierLabel = {
    verified: 'Verified',
    unggulan: 'Unggulan',
    reguler: 'Reguler',
  };

  const tierVariant = {
    verified: 'success',
    unggulan: 'warning',
    reguler: 'neutral',
  } as const;

  return (
    <article
      className={`merchant-card ${
        !merchant.is_open ? 'merchant-closed' : ''
      } ${isFavorite ? 'merchant-favorite' : ''}`}
    >
      <div className="merchant-top">
        <div className="merchant-icon">🏪</div>

        <div className="merchant-top-actions">
          <StatusBadge
            label={merchant.is_open ? 'Buka' : 'Tutup'}
            variant={merchant.is_open ? 'success' : 'danger'}
          />

          <button
            type="button"
            className={`favorite-button ${isFavorite ? 'favorite-active' : ''}`}
            onClick={() => onToggleFavorite(merchant.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Hapus ${merchant.name} dari favorit`
                : `Tambahkan ${merchant.name} ke favorit`
            }
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>
      </div>

      <div className="merchant-info">
        <h3>{merchant.name}</h3>
        <p className="merchant-city">
          📍 {merchant.city}
        </p>
      </div>

      <div className="merchant-badges">
        <StatusBadge
          label={tierLabel[merchant.tier]}
          variant={tierVariant[merchant.tier]}
        />
      </div>

      <div className="merchant-rating">
        <strong>⭐ {merchant.rating.toFixed(1)}</strong>
        <RatingLabel rating={merchant.rating} />
      </div>

      <div className="merchant-order">
        <span>Minimal Pembelian</span>
        <strong>
          {formatMinOrder(merchant.min_order)}
        </strong>
      </div>

      {merchant.promo_text && (
        <div className="promo-box">
          <span>🎁 Promo Spesial</span>
          <p>{merchant.promo_text}</p>
        </div>
      )}
    </article>
  );
}