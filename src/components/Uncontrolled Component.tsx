
import { useRef } from 'react';
import type { FormEvent } from 'react';

function UncontrolledNameForm() {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input = nameInputRef.current;

    if (!input) return;

    alert('Nama yang disubmit (Uncontrolled): ' + input.value);
    input.value = '';
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Uncontrolled Component</h2>

      <label>
        Nama:
        <input
          type="text"
          ref={nameInputRef}
          defaultValue="John Doe"
        />
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledNameForm;
