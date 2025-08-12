import { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';
import { Link } from 'react-router-dom';

export default function RegisterPage() {
  const { login } = useAuth(); // para fallback logar após registrar
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    if (password !== confirm) {
      setErr('As senhas não coincidem');
      return;
    }
    if (password.length < 6) {
      setErr('A senha precisa ter pelo menos 6 caracteres');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('v1/auth/register', { name, email, password });
      // Se a API devolve { token }, já salva e vai para dashboard
      if (data?.token) {
        localStorage.setItem('token', data.token);
        location.href = '/';
      } else {
        // fallback: usar login após registrar
        await login(email, password);
        location.href = '/';
      }
    } catch (e: any) {
      const msg = e?.response?.data?.message || 'Erro ao cadastrar';
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{maxWidth: 480, margin: '80px auto', padding: 24, border: '1px solid #e5e5e5', borderRadius: 12}}>
      <h1>Criar conta</h1>
      <form onSubmit={submit}>
        <input
          value={name}
          onChange={e=>setName(e.target.value)}
          placeholder="Nome"
          required
          style={{width:'100%',padding:10,margin:'8px 0'}}
        />
        <input
          value={email}
          onChange={e=>setEmail(e.target.value)}
          type="email"
          placeholder="Email"
          required
          style={{width:'100%',padding:10,margin:'8px 0'}}
        />
        <input
          value={password}
          onChange={e=>setPassword(e.target.value)}
          type="password"
          placeholder="Senha (mín. 6)"
          required
          style={{width:'100%',padding:10,margin:'8px 0'}}
        />
        <input
          value={confirm}
          onChange={e=>setConfirm(e.target.value)}
          type="password"
          placeholder="Confirmar senha"
          required
          style={{width:'100%',padding:10,margin:'8px 0'}}
        />
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <button type="submit" disabled={loading} style={{width:'100%',padding:12}}>
          {loading ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
      <p style={{marginTop:12}}>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </div>
  );
}
