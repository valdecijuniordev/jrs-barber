import { useEffect, useState } from 'react'
import { supabase } from './supabase'

const WHATSAPP = '5521999999999'
const CHAVE = 'meus_codigos'

function lerCodigos() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) ?? [] } catch { return [] }
}

export function novoCodigo() {
  const b = crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 15) | 64
  b[8] = (b[8] & 63) | 128
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

export function guardarCodigo(codigo) {
  try { localStorage.setItem(CHAVE, JSON.stringify([...lerCodigos(), codigo])) } catch {}
}

export default function MeusAgendamentos({ versao, aoCancelar }) {
  const [lista, setLista] = useState([])
  const [confirmar, setConfirmar] = useState(null)
  const [aviso, setAviso] = useState('')

  useEffect(() => {
    const codigos = lerCodigos()
    if (!codigos.length) return
    supabase.rpc('meus_agendamentos', { p_codigos: codigos }).then(r => setLista(r.data ?? []))
  }, [versao])

    useEffect(() => {
    if (!aviso) return
    const tempo = setTimeout(() => setAviso(''), 3000)
    return () => clearTimeout(tempo)
  }, [aviso])

  async function cancelar(codigo) {
    const { data, error } = await supabase.rpc('cancelar_agendamento', { p_codigo: codigo })
    setConfirmar(null)
    if (error || !data) return setAviso('Não deu pra cancelar. Faltando menos de 30 minutos, fale com o barbeiro.')
    setLista(l => l.filter(a => a.codigo !== codigo))
    setAviso('Agendamento cancelado.')
    aoCancelar()
  }

  if (!lista.length && !aviso) return null

  return (
    <>
      <h2>Meus agendamentos</h2>
      {lista.map(a => (
        <div key={a.codigo} className="resumo" style={{ padding: 16, marginTop: 8 }}>
          <b>{a.servico}</b> · {a.barbeiro}
          <p>{a.data.split('-').reverse().join('/')} às {a.hora.slice(0, 5)}</p>
          <button onClick={() => confirmar === a.codigo ? cancelar(a.codigo) : setConfirmar(a.codigo)}>
            {confirmar === a.codigo ? 'Toque de novo para confirmar' : 'Cancelar'}
          </button>
        </div>
      ))}
      <p style={{ textAlign: 'center' }}>{aviso}</p>
      <p style={{ textAlign: 'center', fontSize: '.85rem' }}>
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" style={{ color: '#d4a937' }}>Cancelar pelo WhatsApp</a>
      </p>
    </>
  )
}