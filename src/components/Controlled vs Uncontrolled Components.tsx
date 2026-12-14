
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

function NameForm() {
  const [name, setName] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert('Nama yang disubmit: ' + name);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Controlled Component</h2>

      <label>
        Nama:
        <input
          type="text"
          value={name}
          onChange={handleChange}
        />
      </label>

      <p>Anda mengetik: {name}</p>
      <button type="submit">Submit</button>
    </form>
  );
}

export default NameForm;
