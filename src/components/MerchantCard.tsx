import type { Merchant } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import StatusBadge from './StatusBadge';
import RatingLabel from './RatingLabel';

interface MerchantCardProps {
  merchant: Merchant;
}

export default function MerchantCard({ merchant }: MerchantCardProps) {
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
      }`}
    >
      <div className="merchant-top">
        <div className="merchant-icon">🏪</div>

        <StatusBadge
          label={merchant.is_open ? 'Buka' : 'Tutup'}
          variant={merchant.is_open ? 'success' : 'danger'}
        />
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