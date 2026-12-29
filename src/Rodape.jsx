const ENDERECO = 'Rua Exemplo, 123 - Centro, Sua Cidade/RJ'
const WHATSAPP = '5521999999999'
const INSTAGRAM = 'https://instagram.com/'

const LINKS = [
  { nome: 'Mapa', url: `https://maps.google.com/?q=${encodeURIComponent(ENDERECO)}`, d: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0' },
  { nome: 'WhatsApp', url: `https://wa.me/${WHATSAPP}`, d: 'M3 21l1.7-4.6A9 9 0 1 1 8 19.500zM9 8.500c0 4 2.500 6.500 6.500 6.500l1-1.500-2.500-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-2.500z' },
  { nome: 'Instagram', url: INSTAGRAM, d: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M17 7h.01' }
]

const titulo = { fontSize: '.7rem', fontWeight: 300, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.55, margin: '28px 0 8px' }

export default function Rodape() {
  return (
    <footer style={{ textAlign: 'center' }}>
      <p style={titulo}>Onde estamos</p>
      <p>{ENDERECO}</p>

      <p style={titulo}>Atendimento</p>
      <p>Terça a sábado, 09:00 às 19:30</p>

      <p style={titulo}>Pagamento</p>
      <p>Dinheiro · Crédito · Débito · Pix</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 28 }}>
        {LINKS.map(link => (
          <a key={link.nome} href={link.url} target="_blank" rel="noreferrer" aria-label={link.nome} style={{ color: '#d4a937' }}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d={link.d} />
            </svg>
          </a>
        ))}
      </div>
    </footer>
  )
}