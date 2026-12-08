import { useState } from 'react';

function ContactForm({ onAddUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (name && email && phone) {
      onAddUser({ name, email, phone });

      setName('');
      setEmail('');
      setPhone('');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Contact</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="tel"
        placeholder="Enter Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <button type="submit">Add Contact</button>
    </form>
  );
}

export default ContactForm;
