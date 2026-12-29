import { useState } from 'react'

export default function Dias({ data, setData }) {
  const [pagina, setPagina] = useState(0)

  const dias = []
  for (let i = 0; i <= 30; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    if (d.getDay() >= 2) dias.push(d) // pula domingo (0) e segunda (1)
  }

  const visiveis = dias.slice(pagina * 5, pagina * 5 + 5)
  const ultima = Math.ceil(dias.length / 5) - 1
  const meses = [...new Set(visiveis.map(d => d.toLocaleDateString('pt-BR', { month: 'long' })))]

  return (
    <>
      <p className="mes">{meses.join(' / ')}</p>
      <div className="dias">
        <button disabled={pagina === 0} onClick={() => setPagina(pagina - 1)}>‹</button>
        {visiveis.map(d => {
          const valor = d.toLocaleDateString('en-CA')
          return (
            <button key={valor} className={data === valor ? 'sel' : ''} onClick={() => setData(valor)}>
              <strong>{d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</strong>
              <small>{d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small>
            </button>
          )
        })}
        <button disabled={pagina >= ultima} onClick={() => setPagina(pagina + 1)}>›</button>
      </div>
    </>
  )
}