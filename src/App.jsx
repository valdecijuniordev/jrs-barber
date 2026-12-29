import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import Dias from './Dias'
import Comodidades from './Comodidades'
import Rodape from './Rodape'
import Dados from './Dados'
import MeusAgendamentos, { novoCodigo, guardarCodigo } from './MeusAgendamentos'

// Troque pelos seus dados
const ENDERECO = 'Rua Exemplo, 123 - Centro, Sua Cidade/RJ'
const WHATSAPP = '5521999999999'
const INSTAGRAM = 'https://instagram.com/'

const ABRE = 9 * 60
const FECHA = 19 * 60 + 30
const minutos = h => Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5))
const texto = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const tempo = m => m < 60 ? `${m}min` : `${Math.floor(m / 60)}h${m % 60 || ''}`

export default function App() {
  const [servicos, setServicos] = useState([])
  const [barbeiros, setBarbeiros] = useState([])
  const [servico, setServico] = useState(null)
  const [barbeiro, setBarbeiro] = useState(null)
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [ocupados, setOcupados] = useState([])
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [aviso, setAviso] = useState('')
  const [versao, setVersao] = useState(0)

  const hoje = new Date().toLocaleDateString('en-CA')
  const agora = minutos(new Date().toTimeString())
  const diaSemana = data ? new Date(data + 'T12:00').getDay() : null
  const fechado = diaSemana === 0 || diaSemana === 1

  useEffect(() => {
    supabase.from('servicos').select('*').order('id').then(r => setServicos(r.data ?? []))
    supabase.from('barbeiros').select('*').order('id').then(r => setBarbeiros(r.data ?? []))
  }, [])

  useEffect(() => {
    setOcupados([])
    if (!barbeiro || !data) return
    supabase
      .rpc('horarios_ocupados', { p_barbeiro: barbeiro.id, p_data: data })
      .then(r => setOcupados(r.data ?? []))
  }, [barbeiro, data, versao])

  useEffect(() => setHora(''), [servico, barbeiro, data])

  const horarios = []
  if (servico) {
    const passo = Math.min(servico.duracao, 30)
        for (let m = ABRE; m <= 19 * 60 && m + servico.duracao <= FECHA; m += passo) horarios.push(m)
  }

  const indisponivel = m =>
    (data === hoje && m <= agora) ||
    ocupados.some(o => m < minutos(o.hora) + o.duracao && m + servico.duracao > minutos(o.hora))

    async function agendar() {
    const codigo = novoCodigo()
    const { error } = await supabase.from('agendamentos').insert({
      codigo,
      servico_id: servico.id,
      barbeiro_id: barbeiro.id,
      data,
      hora,
      cliente_nome: nome.trim(),
      cliente_telefone: telefone.trim()
    })
    if (!error) guardarCodigo(codigo)
    setVersao(v => v + 1)
    setHora('')
    if (error) return setAviso(error.message.includes('LIMITE') ? 'Você já tem 2 horários marcados.' : 'Não deu pra agendar. Tente outro horário.')
    setAviso(`✅ Agendado: ${data.split('-').reverse().join('/')} às ${hora}`)
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="Jr's Barber" />
        <h1>Jr’s Barber</h1>
        <p>Tradição no corte, estilo na atitude.</p>
      </header>
                  <p style={{ textAlign: 'center', fontSize: '.7rem', fontWeight: 300, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.55, margin: '28px 0 0' }}>
        Seu conforto
      </p>
      <Comodidades /> 
            <div style={{ height: 1, background: 'linear-gradient(to right, transparent, #d4a937, transparent)', opacity: 0.5 }} />      

      <h2>Serviço</h2>
      <div className="lista">
        {servicos.map(s => (
          <button key={s.id} className={servico?.id === s.id ? 'item sel' : 'item'} onClick={() => setServico(s)}>
            <span>{s.nome}<small>{tempo(s.duracao)}</small></span>
            <strong>R$ {s.preco}</strong>
          </button>
        ))}
      </div>

      <h2>Barbeiro</h2>
      <div className="dupla">
        {barbeiros.map(b => (
          <button key={b.id} className={barbeiro?.id === b.id ? 'sel' : ''} onClick={() => setBarbeiro(b)}>
            <img src="/barbeiro.png" alt="" />
            {b.nome}
          </button>
        ))}
      </div>

      <h2>Dia</h2>
                  <Dias data={data} setData={setData} />

      {data && fechado && <p>Fechado aos domingos e segundas.</p>}
      {servico && barbeiro && data >= hoje && !fechado && (
        <>
          <h2>Horário</h2>
          <div className="horas">
            {horarios.map(m => (
              <button key={m} className={hora === texto(m) ? 'sel' : ''} disabled={indisponivel(m)} onClick={() => setHora(texto(m))}>
                {texto(m)}
              </button>
            ))}
          </div>
        </>
      )}

      <h2>Seus dados</h2>
            <Dados setNome={setNome} setTelefone={setTelefone} />
            {servico && barbeiro && data && hora && (
        <div className="resumo">
          <div><span>Serviço</span><b>{servico.nome}</b></div>
          <div><span>Barbeiro</span><b>{barbeiro.nome}</b></div>
          <div><span>Data e horário</span><b>{data.split('-').reverse().join('/')} às {hora}</b></div>
          <div className="total"><span>Total</span><b>R$ {servico.preco}</b></div>
        </div>
      )}

      <button className="cta" disabled={!servico || !barbeiro || !hora || !nome.trim() || !telefone.trim()} onClick={agendar}>
        Agendar
      </button>       <p>{aviso}</p>

      <MeusAgendamentos versao={versao} aoCancelar={() => { setVersao(v => v + 1); setAviso('') }} />
        
      <Rodape />
    </main>
  )
}
