import { useState } from 'react'

function ProductCounter() {
    const [quantity, setQuntity] = useState<number>(1)

    function handleIncrement() {
    // TODO 1: Tambahkan jumlah quantity sebanyak 1 menggunakan functional updater
    setQuntity((prev) => prev + 1)
    }

    function handleDecrement() {
        // TODO 2: Kurangi quantity sebanyak 1, tetapi cegah agar nilai tidak kurang dari
        setQuntity((prev) => (prev > 1 ? prev - 1 : 1))
    }
     function handleReset() {
     // TODO 3 : Kembalikan nilai quantity ke angka 1
     setQuntity(1)
     }

     return (
        <div className="counter-box">
            <h3>Simulasi Jumlah Pesanan</h3>
            <div className="counter-display">
                <span>Jumlah Pesanan</span>
                <strong>{quantity}</strong>
            </div>
            <div className="counter-controls">
                <button type="button" className="btn-counter" onClick={handleDecrement}>-</button>
                <button type="button" className="btn-counter" onClick={handleIncrement}>+</button>
                <button type="button" className="btn-reset" onClick={handleReset}>Reset</button>
            </div>
        </div>
     )
}

export default ProductCounter