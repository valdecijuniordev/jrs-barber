import { useEffect, useState } from 'react'

const ITENS = [
  { nome: 'Wi-Fi', d: 'M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01' },
  { nome: 'Estacionamento', d: 'M5 11l2-5h10l2 5M3 11h18v6H3zM6 17v2M18 17v2M7 14h.01M17 14h.01' },
  { nome: 'Ar-condicionado', d: 'M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M18.1 5.6L17.2 9l3.4.9M18.1 18.4L17.2 15l3.4-.9M5.9 5.6L6.8 9l-3.4.9M5.9 18.4L6.8 15l-3.4-.9' },
  { nome: 'Acessibilidade', d: 'M11 2.5a1.5 1.5 0 1 0 .01 0M11 8v6h5l2 5h2M11 10h5M8 11.5a5 5 0 1 0 7 6.5' },
  { nome: 'Crianças', d: 'M4.5 13a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0-15 0M4.7 11.5a2 2 0 0 0 0 3.5M19.3 11.5a2 2 0 0 1 0 3.5M12 5.5c-1-2 1-4 3-3M9.5 12h.01M14.5 12h.01M9 15.5c1.5 2 4.5 2 6 0' }
]

export default function Comodidades() {
  const [aberto, setAberto] = useState(null)

  useEffect(() => {
    if (!aberto) return
    const tempo = setTimeout(() => setAberto(null), 1500)
    return () => clearTimeout(tempo)
  }, [aberto])

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 14, margin: '8px 0 32px' }}>
      {ITENS.map(item => (
        <button
          key={item.nome}
          aria-label={item.nome}
          onClick={() => setAberto(item.nome)}
          style={{ position: 'relative', width: 44, height: 44, padding: 10, border: 0, background: 'none', color: '#d4a937' }}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d={item.d} />
          </svg>
          {aberto === item.nome && (
            <span style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: '.8rem', padding: '4px 10px', borderRadius: 20, background: '#f3ead7', color: '#1c2023' }}>
              {item.nome}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}