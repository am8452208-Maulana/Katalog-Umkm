// src/components/SimpleFormPreview.tsx
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

interface SimpleFormValues {
  productName: string
  merchantName: string
}

function SimpleFormPreview() {
  const [formValues, setFormValues] = useState<SimpleFormValues>({
    productName: '',
    merchantName: '',
  })

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    // TODO 1: Perbarui state formValues secara aman menggunakan spread operator
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // TODO 2: Hentikan perilaku bawaan reload halaman browser
    event.preventDefault()
    alert(`Data terkirim: ${formValues.productName} dari ${formValues.merchantName}`)
  }

  return (
    <div className="preview-container">
      <h3>Pratinjau Form Cepat</h3>
      <form className="preview-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div>
            <label htmlFor="productName">
              Nama Barang:
              <input
                id="productName"
                name="productName"
                value={formValues.productName}
                onChange={handleChange}
                placeholder="Contoh: Madu Hutan"
                required
              />
            </label>
          </div>

          <div>
            <label htmlFor="merchantName">
              Nama UMKM:
              <input
                id="merchantName"
                name="merchantName"
                value={formValues.merchantName}
                onChange={handleChange}
                placeholder="Contoh: Berkah Tani"
                required
              />
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary">Kirim Data</button>
      </form>

      {/* Pratinjau langsung isi formulir */}
      <div className="live-preview">
        <h4>Pratinjau Nyata:</h4>
        <p>Produk: <strong>{formValues.productName || '(belum diisi)'}</strong></p>
        <p>Penjual: <strong>{formValues.merchantName || '(belum diisi)'}</strong></p>
      </div>
    </div>
  )
}

export default SimpleFormPreview 