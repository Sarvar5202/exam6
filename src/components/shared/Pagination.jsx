export default function Pagination({ page, total, perPage, onChange }) {
  const totalPages = Math.ceil(total / perPage)
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            border: p === page ? 'none' : '1.5px solid #e2e8f0',
            background: p === page ? '#46A358' : '#fff',
            color: p === page ? '#fff' : '#3d3d3d',
            fontSize: 14,
            fontWeight: p === page ? 700 : 500,
            cursor: 'pointer',
            transition: 'all 0.18s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: p === page ? '0 2px 8px rgba(70,163,88,0.18)' : 'none',
          }}
          onMouseEnter={e => {
            if (p !== page) {
              e.currentTarget.style.borderColor = '#46A358'
              e.currentTarget.style.color = '#46A358'
            }
          }}
          onMouseLeave={e => {
            if (p !== page) {
              e.currentTarget.style.borderColor = '#e2e8f0'
              e.currentTarget.style.color = '#3d3d3d'
            }
          }}
        >
          {p}
        </button>
      ))}

      {}
      <button
        onClick={() => onChange(Math.min(page + 1, totalPages))}
        disabled={page === totalPages}
        style={{
          width: 38,
          height: 38,
          borderRadius: 8,
          border: '1.5px solid #e2e8f0',
          background: '#fff',
          color: '#3d3d3d',
          cursor: page === totalPages ? 'not-allowed' : 'pointer',
          opacity: page === totalPages ? 0.35 : 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.18s',
        }}
        onMouseEnter={e => {
          if (page !== totalPages) {
            e.currentTarget.style.borderColor = '#46A358'
            e.currentTarget.style.color = '#46A358'
          }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = '#e2e8f0'
          e.currentTarget.style.color = '#3d3d3d'
        }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  )
}
