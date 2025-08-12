import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';
import TaskForm, { type Task } from '../components/TaskForm';
import FilterBar from '../components/FilterBar'; // <-- Update this path if necessary

const API_VERSION = import.meta.env.VITE_API_VERSION || 'v1';

type TaskRow = Task & { id: number };

export default function TasksPage(){
  const { logout } = useAuth();
  const [tasks,setTasks] = useState<TaskRow[]>([]);
  const [status,setStatus] = useState('');
  const [editing,setEditing] = useState<TaskRow|null>(null);

  async function load(){
    const { data } = await api.get(`/${API_VERSION}/tasks`);
    setTasks(data);
  }
  useEffect(()=>{ load(); });

  async function save(t:Task){
    if (editing) {
      await api.put(`/${API_VERSION}/tasks/${editing.id}`, t);
    } else {
      await api.post(`/${API_VERSION}/tasks`, t);
    }
    setEditing(null);
    await load();
  }
  async function del(id:number){ await api.delete(`/${API_VERSION}/tasks/${id}`); await load(); }

  return (
    <div style={{maxWidth:960, margin:'40px auto', padding:16}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Minhas Tarefas {API_VERSION.toUpperCase()}</h1>
        <button onClick={logout}>Sair</button>
      </header>

      <FilterBar status={status} setStatus={setStatus}/>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
        <div>
          <h3>{editing ? 'Editar' : 'Nova'} tarefa</h3>
          <TaskForm initial={editing} onSave={save} onCancel={()=>setEditing(null)} />
        </div>

        <div>
          <h3>Lista</h3>
          <ul style={{listStyle:'none',padding:0}}>
            {tasks.map(t=>(
              <li key={t.id} style={{border:'1px solid #eee',borderRadius:10,padding:12,marginBottom:10}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <strong>{t.title}</strong>
                  <span>{(t as any).priority ? `P${(t as any).priority}` : t.status}</span>
                </div>
                {t.description && <p style={{margin:'8px 0'}}>{t.description}</p>}
                {t.due_date && <small>Entrega: {new Date(t.due_date).toLocaleString()}</small>}
                <div style={{display:'flex',gap:8,marginTop:8}}>
                  <button onClick={()=>setEditing(t)}>Editar</button>
                  <button onClick={()=>del(t.id)}>Excluir</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
