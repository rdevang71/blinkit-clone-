import React, { useState } from 'react';
import API from '../services/api';

export default function Auth(){
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if(mode === 'login'){
        const res = await API.post('/auth/login', { email, password });
        alert('Logged in: ' + res.data.user.name);
        localStorage.setItem('token', res.data.token);
      } else {
        const res = await API.post('/auth/register', { name, email, password });
        alert('Registered: ' + res.data.user.name);
        localStorage.setItem('token', res.data.token);
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
        {mode === 'register' && (
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        )}
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <div>
          <button type="submit">Submit</button>
          <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ marginLeft: 8 }}>{mode === 'login' ? 'Switch to Register' : 'Switch to Login'}</button>
        </div>
      </form>
    </div>
  );
}
