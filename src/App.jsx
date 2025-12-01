import React, { useState } from 'react';

export default function App() {
  const [rfqs, setRfqs] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });

  const postRFQ = () => {
    setRfqs([...rfqs, { ...form, id: Date.now() }]);
    setForm({ title: '', description: '' });
  };

  return (
    <div style={{ padding: 30, fontFamily: 'Arial' }}>
      <h1>ProcureX MVP</h1>

      <h2>Create RFQ</h2>
      <input
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      /><br/><br/>
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      /><br/><br/>
      <button onClick={postRFQ}>Post RFQ</button>

      <h2>RFQs</h2>
      {rfqs.map(r => (
        <div key={r.id} style={{ border: '1px solid #ccc', padding: 10, margin: 5 }}>
          <strong>{r.title}</strong>
          <p>{r.description}</p>
        </div>
      ))}
    </div>
  );
}
