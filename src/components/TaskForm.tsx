import { useEffect, useState } from 'react';
const API_VERSION = import.meta.env.VITE_API_VERSION || 'v1';
type BaseTask = { id?: number; title: string; description?: string; status?: 'pending'|'done'; due_date?: string };
type TaskV2 = BaseTask & { priority?: number }; // 1..3
export type Task = BaseTask | TaskV2;

export default function TaskForm({ initial, onSave, onCancel }:{
  initial: Task|null; onSave:(t:Task)=>Promise<void>; onCancel:()=>void;
}){
  const [model,setModel] = useState<Task>(initial ?? { title:'', description:'', status:'pending', due_date:'' });

  useEffect(()=>{ setModel(initial ?? { title:'', description:'', status:'pending', due_date:'' }); },[initial]);
  function bind<K extends keyof Task>(k:K){ return (e:any)=> setModel({...model,[k]:e.target.value}); }
  async function submit(e:any){ e.preventDefault(); await onSave(model); }

  return (
    <form onSubmit={submit} style={{display:'grid',gap:8}}>
      <input value={model.title} onChange={bind('title')} placeholder="Título" required/>
      <textarea value={model.description||''} onChange={bind('description')} placeholder="Descrição"/>
      <input type="datetime-local" value={(model.due_date||'').slice(0,16)} onChange={bind('due_date')} />
      {API_VERSION==='v2' && (
        <select value={String((model as TaskV2).priority ?? 2)} onChange={bind('priority' as any)}>
          <option value="1">Prioridade: 1 (baixa)</option>
          <option value="2">Prioridade: 2 (normal)</option>
          <option value="3">Prioridade: 3 (alta)</option>
        </select>
      )}
      <div style={{display:'flex',gap:8}}>
        <button type="submit">Salvar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}
