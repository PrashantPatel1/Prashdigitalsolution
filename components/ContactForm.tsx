'use client';

import { useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      setStatus('error');
      console.error('Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
      return;
    }

    setStatus('loading');

    const { error } = await supabase.from('contact_messages').insert([
      {
        name,
        email,
        company,
        message
      }
    ]);

    if (error) {
      setStatus('error');
      console.error(error);
      return;
    }

    setStatus('success');
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-300">Name</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-300"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-300">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-300"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-slate-300">Company</span>
        <input
          type="text"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-300"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-300">Message</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          rows={5}
          className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-300"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 sm:w-auto"
      >
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>

      {status === 'success' && <p className="text-sm text-emerald-300">Message sent successfully. We will contact you soon.</p>}
      {status === 'error' && <p className="text-sm text-rose-300">There was an error sending your message. Please try again.</p>}
    </form>
  );
}
