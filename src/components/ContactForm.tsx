
import { useState, type ChangeEvent, type FormEvent } from "react";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "name") {
      setName(value);
    } else if (name === "email") {
      setEmail(value);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert(`Nama: ${name}\nEmail: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Masukkan nama"
        value={name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Masukkan email"
        value={email}
        onChange={handleChange}
      />

      <button type="submit">Kirim</button>
    </form>
  );
}

export default ContactForm;
