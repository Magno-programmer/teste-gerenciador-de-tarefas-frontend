import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';

export default function LoginPage(){
  const { login } = useAuth();
  const [email,setEmail] = useState('demo@ex.com');
  const [password,setPassword] = useState('demo');
  const [err,setErr] = useState('');

  async function submit(e:React.FormEvent){
    e.preventDefault();
    try {
      await login(email,password);
      location.href='/';
    } catch (e:any) {
      setErr(e?.response?.data?.message || 'Erro ao entrar');
    }
  }

  return (
    <div style={{maxWidth:420, margin:'80px auto', padding:24, border:'1px solid #e5e5e5', borderRadius:12}}>
      <h1>Entrar</h1>
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:'100%',padding:10,margin:'8px 0'}}/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Senha" style={{width:'100%',padding:10,margin:'8px 0'}}/>
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <button type="submit" style={{width:'100%',padding:12}}>Entrar</button>
      </form>
      <p style={{marginTop:12}}>
        Não tem conta? <a href="/cadastrar">Criar conta</a>
      </p>
    </div>
  );
}
