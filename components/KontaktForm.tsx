'use client';   // ← WICHTIG: Das muss ganz oben stehen!

import { useState } from 'react';
import { supabaseClient } from '@/lib/supabase';

interface KontaktFormProps {
  onSubmit: (data: any) => void;
}

const KontaktForm = ({ onSubmit }: KontaktFormProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await supabaseClient.from('contact').insert({ name, email, message });
    onSubmit({ name, email, message });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="bg-gray-800 text-white py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Kontaktiere mich</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="bg-gray-700 p-3 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-gray-700 p-3 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <textarea
            rows={4}
            placeholder="Nachricht"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="bg-gray-700 p-3 rounded-lg focus:outline-none focus:border-blue-500"
          ></textarea>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800">
            Absenden
          </button>
        </form>
      </div>
    </section>
  );
};

export default KontaktForm;