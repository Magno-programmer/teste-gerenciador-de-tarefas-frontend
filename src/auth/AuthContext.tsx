import React, { createContext, useContext, useState } from 'react';
import api from '../api/axios';

type AuthCtx = { token: string|null; login: (email:string,pwd:string)=>Promise<void>; logout: ()=>void; };
const Ctx = createContext<AuthCtx>(null!);

export const AuthProvider: React.FC<{children:React.ReactNode}> = ({children})=>{
  const [token,setToken] = useState<string|null>(localStorage.getItem('token'));
  async function login(email:string,password:string){
    const { data } = await api.post(`/${import.meta.env.VITE_API_VERSION}/auth/login`, { email, password });
    localStorage.setItem('token', data.token);
    setToken(data.token);
  }
  function logout(){ localStorage.removeItem('token'); setToken(null); location.href='/login'; }
  return <Ctx.Provider value={{token,login,logout}}>{children}</Ctx.Provider>;
};
export const useAuth = ()=>useContext(Ctx);
