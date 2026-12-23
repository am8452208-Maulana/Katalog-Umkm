import {useState} from 'react'

function ProductCounter(){
    const [quantity, setQuantity]= useState<number>(1)

    function handleIncrement(){
        setQuantity((prev) => prev +1)
    }

    function handleDecrement() {
        setQuantity((prev) => (prev > 1 ? prev -1 : 1))
    }
    function handleReset(){
        setQuantity(1)
    }
     return (
    <div className="counter-box">
      <p>Jumlah Pesanan: <strong>{quantity}</strong></p>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="button" onClick={handleDecrement}>-</button>
        <button type="button" onClick={handleIncrement}>+</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </div>
    </div>
  )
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