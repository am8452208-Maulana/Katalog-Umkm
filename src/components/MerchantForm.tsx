
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import MerchantCard from './MerchantCard';
import type { Merchant, MerchantFormValues } from '../types/merchant';

interface MerchantFormProps {
  onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void;
}

type FormErrors = Partial<Record<keyof MerchantFormValues, string>>;

const initialFormValues: MerchantFormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '',
  promo_text: '',
  agree: false,
};

function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
  const [formValues, setFormValues] =
    useState<MerchantFormValues>(initialFormValues);

  const [errors, setErrors] = useState<FormErrors>({});

  
  // Satu handler untuk semua input
  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = event.target;
    const name = target.name as keyof MerchantFormValues;

    const value =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value;

    setFormValues((prev) => {
      if (name === 'agree') {
        return {
          ...prev,
          agree: Boolean(value),
        };
      }

      if (name === 'tier') {
        return {
          ...prev,
          tier: value as MerchantFormValues['tier'],
        };
      }

      return {
        ...prev,
        [name]: String(value),
      };
    });

    // Hapus error ketika pengguna memperbaiki input
    setErrors((prev) => {
      const updatedErrors = { ...prev };
      delete updatedErrors[name];
      return updatedErrors;
    });
  };


  // Proses submit dan validasi
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: FormErrors = {};

    if (!formValues.name.trim()) {
      newErrors.name = 'Nama toko wajib diisi.';
    }

    if (!formValues.city.trim()) {
      newErrors.city = 'Kota wajib diisi.';
    }

    const minOrder = Number(formValues.min_order);

    if (
      formValues.min_order.trim() === '' ||
      !Number.isFinite(minOrder) ||
      minOrder < 0
    ) {
      newErrors.min_order = 'Minimal order harus berupa angka 0 atau lebih.';
    }

    if (!formValues.agree) {
      newErrors.agree = 'Kamu harus menyetujui syarat kemitraan.';
    }

    setErrors(newErrors);

    // Hentikan submit jika masih ada kesalahan
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newMerchant: Omit<Merchant, 'id'> = {
      name: formValues.name.trim(),
      city: formValues.city.trim(),
      tier: formValues.tier,
      rating: 0,
      is_open: true,
      min_order: minOrder,
      ...(formValues.promo_text.trim()
        ? { promo_text: formValues.promo_text.trim() }
        : {}),
    };

    onSubmitMerchant(newMerchant);

    // Reset formulir setelah berhasil
    setFormValues({ ...initialFormValues });
    setErrors({});
  };

  // Data untuk pratinjau langsung
  const parsedMinOrder = Number(formValues.min_order);

  const previewMinOrder =
    formValues.min_order.trim() !== '' &&
    Number.isFinite(parsedMinOrder) &&
    parsedMinOrder >= 0
      ? parsedMinOrder
      : 0;

  const previewMerchant: Merchant = {
    id: 0,
    name: formValues.name.trim() || '(belum diisi)',
    city: formValues.city.trim(),
    tier: formValues.tier,
    rating: 0,
    is_open: true,
    min_order: previewMinOrder,
    ...(formValues.promo_text.trim()
      ? { promo_text: formValues.promo_text.trim() }
      : {}),
  };

  return (
    <section className="merchant-form-section">
      <h2>Form Pendaftaran Mitra UMKM</h2>

      <div className="merchant-form-layout">
        <form className="merchant-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nama Toko</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Masukkan nama toko"
              className={errors.name ? 'input-invalid' : ''}
            />
            {errors.name && (
              <p className="form-error">{errors.name}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="city">Kota</label>
            <input
              id="city"
              name="city"
              type="text"
              value={formValues.city}
              onChange={handleChange}
              placeholder="Masukkan kota"
              className={errors.city ? 'input-invalid' : ''}
            />
            {errors.city && (
              <p className="form-error">{errors.city}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="tier">Kategori Mitra</label>
            <select
              id="tier"
              name="tier"
              value={formValues.tier}
              onChange={handleChange}
            >
              <option value="reguler">Reguler</option>
              <option value="unggulan">Unggulan</option>
              <option value="verified">Verified</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="min_order">Minimal Order (Rp)</label>
            <input
              id="min_order"
              name="min_order"
              type="number"
              min="0"
              value={formValues.min_order}
              onChange={handleChange}
              placeholder="Contoh: 10000"
              className={errors.min_order ? 'input-invalid' : ''}
            />
            {errors.min_order && (
              <p className="form-error">{errors.min_order}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="promo_text">Promo Toko (Opsional)</label>
            <textarea
              id="promo_text"
              name="promo_text"
              value={formValues.promo_text}
              onChange={handleChange}
              placeholder="Masukkan informasi promo toko"
              rows={4}
            />
          </div>

          <div className="form-group checkbox-group">
            <label htmlFor="agree">
              <input
                id="agree"
                name="agree"
                type="checkbox"
                checked={formValues.agree}
                onChange={handleChange}
              />
              Saya menyetujui syarat kemitraan
            </label>

            {errors.agree && (
              <p className="form-error">{errors.agree}</p>
            )}
          </div>

          <button type="submit" className="submit-button">
            Daftar Sebagai Mitra
          </button>
        </form>

        <div className="merchant-preview">
          <h3>Pratinjau Kartu Mitra</h3>
          <p className="preview-description">
            Tampilan kartu toko akan berubah mengikuti data yang kamu isi.
          </p>

          <MerchantCard merchant={previewMerchant} />
        </div>
      </div>
    </section>
  );
}

export default MerchantForm;
