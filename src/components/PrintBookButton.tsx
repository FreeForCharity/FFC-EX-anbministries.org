'use client'

export default function PrintBookButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      style={{
        background: '#004a82',
        color: '#fff',
        border: 0,
        borderRadius: 999,
        padding: '14px 22px',
        font: 'inherit',
        fontWeight: 700,
        minHeight: 48,
        cursor: 'pointer',
      }}
    >
      🖨 Print Both Pages
    </button>
  )
}
