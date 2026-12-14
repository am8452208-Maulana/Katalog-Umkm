
import type { ChangeEvent, MouseEvent } from 'react';

function LinkPreventer() {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    console.log('Link diklik, tapi navigasi dicegah!');
    alert('Anda mencoba mengklik link, tapi saya mencegahnya!');
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    console.log('Nilai input:', event.target.value);
  };

  return (
    <div>
      <h2>SyntheticEvent Objects</h2>

      <a href="https://www.google.com" onClick={handleClick}>
        Klik Saya (Navigasi Dicegah)
      </a>

      <br />
      <br />

      <input
        type="text"
        onChange={handleInputChange}
        placeholder="Ketik sesuatu..."
      />
    </div>
  );
}

export default LinkPreventer;
