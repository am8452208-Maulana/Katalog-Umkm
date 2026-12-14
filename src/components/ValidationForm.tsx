
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

function ValidationForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (value: string): string => {
    return value.includes('@')
      ? ''
      : 'Email harus mengandung karakter "@"';
  };

  const validatePassword = (value: string): string => {
    return value.length >= 6
      ? ''
      : 'Password minimal 6 karakter';
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    setEmailError(validateEmail(newEmail));
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setPasswordError(validatePassword(newPassword));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (!nextEmailError && !nextPasswordError && email.trim() && password) {
      alert('Formulir berhasil disubmit!');
      console.log({ email, password });
    } else {
      alert('Mohon perbaiki kesalahan dalam formulir.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulir dengan Validasi</h2>

      <div>
        <label>
          Email:
          <input
            type="text"
            value={email}
            onChange={handleEmailChange}
          />
        </label>

        {emailError && (
          <p style={{ color: 'red', fontSize: '0.8em' }}>
            {emailError}
          </p>
        )}
      </div>

      <div>
        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
          />
        </label>

        {passwordError && (
          <p style={{ color: 'red', fontSize: '0.8em' }}>
            {passwordError}
          </p>
        )}
      </div>

      <button type="submit">Login</button>
    </form>
  );
}

export default ValidationForm;
