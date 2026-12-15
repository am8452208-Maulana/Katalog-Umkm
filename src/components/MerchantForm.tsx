import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { isMerchantTier, MERCHANT_TIERS } from '../types/merchant';
import type { CreateMerchantInput } from '../types/merchant';

interface MerchantFormProps {
  onSubmit: (input: CreateMerchantInput) => Promise<void>;
}

// Nilai form selalu berupa string (nilai asli elemen input)
interface FormValues {
  name: string;
  city: string;
  tier: string;
  min_order: string;
  promo_text: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '0',
  promo_text: '',
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim() === '') {
    errors.name = 'Nama mitra wajib diisi.';
  }
  if (values.city.trim() === '') {
    errors.city = 'Kota wajib diisi.';
  }
  if (!isMerchantTier(values.tier)) {
    errors.tier = 'Tier tidak valid.';
  }

  const minOrder = Number(values.min_order);
  if (
    values.min_order.trim() === '' ||
    Number.isNaN(minOrder) ||
    minOrder < 0
  ) {
    errors.min_order = 'Minimal pembelian harus berupa angka 0 atau lebih.';
  }

  return errors;
}

// Mengubah nilai form (string) menjadi CreateMerchantInput
function toInput(values: FormValues): CreateMerchantInput {
  const promoText = values.promo_text.trim();

  return {
    name: values.name.trim(),
    city: values.city.trim(),
    tier: isMerchantTier(values.tier) ? values.tier : 'reguler',
    min_order: Number(values.min_order),
    is_open: true,
    rating: 0,
    // promo_text tidak dikirim jika kosong
    ...(promoText !== '' ? { promo_text: promoText } : {}),
  };
}

export default function MerchantForm({ onSubmit }: MerchantFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Satu handler untuk semua field
  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await onSubmit(toInput(values));
      setValues(INITIAL_VALUES); // reset hanya jika berhasil
    } catch {
      // form TIDAK direset saat gagal
      setSubmitError(
        'Gagal menyimpan mitra. Pastikan server berjalan, lalu coba lagi.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="merchant-form" onSubmit={handleSubmit} noValidate>
      <h2>Daftarkan Mitra Baru</h2>

      <div className="form-field">
        <label htmlFor="merchant-name">Nama mitra</label>
        <input
          id="merchant-name"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="merchant-city">Kota</label>
        <input
          id="merchant-city"
          name="city"
          value={values.city}
          onChange={handleChange}
        />
        {errors.city && <p className="field-error">{errors.city}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="merchant-tier">Tier</label>
        <select
          id="merchant-tier"
          name="tier"
          value={values.tier}
          onChange={handleChange}
        >
          {MERCHANT_TIERS.map((tier) => (
            <option key={tier} value={tier}>
              {tier}
            </option>
          ))}
        </select>
        {errors.tier && <p className="field-error">{errors.tier}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="merchant-min-order">Minimal pembelian (Rp)</label>
        <input
          id="merchant-min-order"
          name="min_order"
          type="number"
          min={0}
          value={values.min_order}
          onChange={handleChange}
        />
        {errors.min_order && <p className="field-error">{errors.min_order}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="merchant-promo">Teks promo (opsional)</label>
        <input
          id="merchant-promo"
          name="promo_text"
          value={values.promo_text}
          onChange={handleChange}
        />
      </div>

      {submitError && (
        <p role="alert" className="form-error">
          {submitError}
        </p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Menyimpan...' : 'Daftarkan Mitra'}
      </button>
    </form>
  );
}