import { useState } from 'react';
import Head from 'next/head';

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([
    { id: 1, name: 'User1', verified: false, blocked: false },
    { id: 2, name: 'User2', verified: true, blocked: false },
  ]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'support@staff' && password === 'supportstaffteam') {
      setIsLoggedIn(true);
    } else {
      alert('Credenziali errate');
    }
  };

  const toggleVerify = (id) => {
    setUsers(users.map(user => user.id === id ? { ...user, verified: !user.verified } : user));
  };

  const toggleBlock = (id) => {
    setUsers(users.map(user => user.id === id ? { ...user, blocked: !user.blocked } : user));
  };

  if (!isLoggedIn) {
    return (
      <>
        <Head>
          <title>Admin Panel - Sollary</title>
        </Head>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', width: '300px' }}>
            <h2>Admin Login</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Admin Panel - Sollary</title>
      </Head>
      <div style={{ padding: '20px' }}>
        <h1>Admin Panel</h1>
        <h2>Gestione Utenti</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Nome</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Verificato</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Bloccato</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Azioni</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.name}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.verified ? 'Sì' : 'No'}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.blocked ? 'Sì' : 'No'}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <button onClick={() => toggleVerify(user.id)}>Toggle Verifica</button>
                  <button onClick={() => toggleBlock(user.id)}>Toggle Blocco</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}