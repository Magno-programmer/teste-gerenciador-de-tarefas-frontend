
export default function FilterBar({status,setStatus}:{
  status: string;
  setStatus: (v: string) => void;
}) {
  return (
    <div style={{display:'flex',gap:12,margin:'12px 0'}}>
      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="">Todos</option>
        <option value="pending">Pendentes</option>
        <option value="done">Concluídas</option>
      </select>
    </div>
  );
}
