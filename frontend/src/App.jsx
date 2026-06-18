import React, { useState, useEffect } from 'react';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchMessages() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/messages');
      if (!res.ok) {
        throw new Error('Failed to fetch messages');
      }
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!inputText.trim()) {
      return;
    }
    setError(null);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });
      if (!res.ok) {
        throw new Error('Failed to send message');
      }
      setInputText('');
      await fetchMessages();
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>PingBoard</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: '8px', fontSize: '14px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', fontSize: '14px' }}>
          Send
        </button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Loading...</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {messages.map((message) => (
          <li key={message.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            <span>{message.text}</span>
            <small style={{ marginLeft: '12px', color: '#888' }}>
              {message.createdAt}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}
