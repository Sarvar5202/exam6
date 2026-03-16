import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return (
    <div
      className="rounded-xl overflow-hidden mb-6 relative"
      style={{
        backgroundColor: '#f4f9f4',
        minHeight: 340,
      }}
    >
      {}
      <div
        className="hidden md:flex items-stretch"
        style={{ minHeight: 340 }}
      >
        {}
        <div
          className="flex flex-col justify-center"
          style={{
            paddingLeft: 56,
            paddingTop: 50,
            paddingBottom: 60,
            width: '55%',
            flexShrink: 0,
            zIndex: 2,
            position: 'relative',
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#999',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            WELCOME TO GREENSHOP
          </p>

          <h1
            style={{
              fontSize: 60,
              fontWeight: 900,
              lineHeight: 1.0,
              color: '#1a1a1a',
              marginBottom: 22,
              letterSpacing: '-0.01em',
            }}
          >
            LET'S MAKE A<br />
            BETTER{' '}
            <span style={{ color: '#46A358' }}>PLANET</span>
          </h1>

          <p
            style={{
              fontSize: 13,
              color: '#999',
              lineHeight: 1.7,
              maxWidth: 320,
              marginBottom: 32,
            }}
          >
            We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!
          </p>

          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: '#46A358',
              color: '#fff',
              fontWeight: 700,
              fontSize: 13,
              padding: '14px 36px',
              borderRadius: 6,
              letterSpacing: '0.08em',
              width: 'fit-content',
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#3a9048'}
            onMouseLeave={e => e.currentTarget.style.background = '#46A358'}
          >
            SHOP NOW
          </Link>
        </div>

        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <img
            src="/images/hero_plant.png"
            alt="Hero plant"
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              height: '108%',
              width: 'auto',
              objectFit: 'contain',
              objectPosition: 'bottom right',
              
              display: 'block',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          />
        </div>
      </div>

      <div
        className="md:hidden relative"
        style={{ minHeight: 210, padding: '24px 20px 52px' }}
      >
        <div style={{ maxWidth: '58%' }}>
          <p style={{ fontSize: 9, fontWeight: 600, color: '#aaa', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 8 }}>
            WELCOME TO GREENSHOP
          </p>
          <h2 style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.08, color: '#1a1a1a', marginBottom: 10 }}>
            LET'S MAKE A<br />
            BETTER <span style={{ color: '#46A358' }}>PLANET</span>
          </h2>
          <p style={{ fontSize: 11, color: '#999', lineHeight: 1.6, marginBottom: 18 }}>
            We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!
          </p>
          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              background: '#46A358',
              color: '#fff',
              fontWeight: 700,
              fontSize: 11,
              padding: '10px 22px',
              borderRadius: 5,
              textDecoration: 'none',
            }}
          >
            SHOP NOW
          </Link>
        </div>

        <img
          src="/images/hero_plant.png"
          alt="plant"
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            height: 190,
            width: 'auto',
            objectFit: 'contain',
            objectPosition: 'bottom right',
              
            pointerEvents: 'none',
          }}
        />
      </div>

      {}
      <div
        style={{
          position: 'absolute',
          bottom: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 7,
          zIndex: 10,
        }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              height: 7,
              width: i === 0 ? 24 : 7,
              borderRadius: 9999,
              background: i === 0 ? '#46A358' : '#ccc',
              display: 'block',
            }}
          />
        ))}
      </div>
    </div>
  )
}
