import { useState } from 'react'

function formatar(d) {
  if (d.length <= 2) return d
  const resto = d.slice(2)
  const numero = resto.length > 5 ? `${resto.slice(0, 5)}-${resto.slice(5)}` : resto
  return `(${d.slice(0, 2)}) ${numero}`
}

const semNumeros = texto => texto.replace(/[0-9]/g, '')

export default function Dados({ setNome, setTelefone }) {
  const [primeiro, setPrimeiro] = useState('')
  const [ultimo, setUltimo] = useState('')
  const [digitos, setDigitos] = useState('')

  const celularOk = digitos.length === 11 && digitos[2] === '9'

  function mudarNome(p, u) {
    setPrimeiro(p)
    setUltimo(u)
    const ok = p.trim().length >= 2 && u.trim().length >= 2
    setNome(ok ? `${p.trim()} ${u.trim()}` : '')
  }

  function mudarTelefone(texto) {
    const d = texto.replace(/\D/g, '').slice(0, 11)
    setDigitos(d)
    setTelefone(d.length === 11 && d[2] === '9' ? d : '')
  }

  return (
    <>
      <input placeholder="Nome" value={primeiro} onChange={e => mudarNome(semNumeros(e.target.value), ultimo)} />
      <input placeholder="Sobrenome" value={ultimo} onChange={e => mudarNome(primeiro, semNumeros(e.target.value))} />
      <input type="tel" inputMode="numeric" placeholder="Celular com DDD" value={formatar(digitos)} onChange={e => mudarTelefone(e.target.value)} />
      {digitos && !celularOk && <p style={{ opacity: 0.6, fontSize: '.85rem' }}>Digite um celular válido: (21) 99999-9999</p>}
    </>
  )
}