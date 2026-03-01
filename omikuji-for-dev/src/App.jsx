import { useState } from 'react'

const FORTUNES = [
  {
    level: '大吉',
    levelEn: 'Daikichi',
    luck: 'Great Fortune',
    color: '#c0392b',
    overall: 'The gods smile upon your repository today.',
    work: 'Your PR will be merged without a single change request. The reviewer writes only: "🚀 LGTM".',
    study: 'A new pattern will reveal itself to you. You will understand it immediately.',
    advice: 'Ship it. The stars align today.',
  },
  {
    level: '吉',
    levelEn: 'Kichi',
    luck: 'Good Fortune',
    color: '#b87050',
    overall: 'The branches are clear. Conflicts are few.',
    work: 'CI passes on the first push. Tests are green. Your review goes live within the hour.',
    study: 'The documentation you need exists. You will find it on the first search.',
    advice: 'Trust what you have built.',
  },
  {
    level: '中吉',
    levelEn: 'Chukichi',
    luck: 'Middle Fortune',
    color: '#9a8840',
    overall: 'The path is clear, though not without small obstacles.',
    work: 'You will fix one bug and discover two others. Both are small. One teaches you something new.',
    study: 'A concept you struggled with will suddenly make sense today.',
    advice: 'Document what you learn.',
  },
  {
    level: '小吉',
    levelEn: 'Shokichi',
    luck: 'Small Fortune',
    color: '#4a7a5a',
    overall: 'Small gains accumulate. Progress is steady.',
    work: 'Your refactor will be appreciated. Someone will suggest a better name. They will be right.',
    study: 'A new shortcut will save you minutes every day from now on.',
    advice: 'Naming is an art. Keep learning.',
  },
  {
    level: '末吉',
    levelEn: 'Suekichi',
    luck: 'Future Fortune',
    color: '#3a6a7a',
    overall: 'Fortune lies ahead, not today. Patience is required.',
    work: 'The deploy will succeed — eventually. There is a missing environment variable.',
    study: 'The tutorial you find will be outdated. Read the source instead.',
    advice: 'Check .env.example. Always.',
  },
  {
    level: '凶',
    levelEn: 'Kyo',
    luck: 'Misfortune',
    color: '#6a5a8a',
    overall: 'The logs speak warnings. Listen carefully today.',
    work: 'Merge conflicts await in files you did not touch. git blame will reveal the truth.',
    study: 'The Stack Overflow answer you trust is from 2014.',
    advice: 'Breathe. Resolve carefully.',
  },
  {
    level: '大凶',
    levelEn: 'Daikyo',
    luck: 'Great Misfortune',
    color: '#4a4555',
    overall: 'Do not deploy today. The gods are not watching your pipeline.',
    work: 'You push to main on a Friday. The logs say: "undefined is not a function."',
    study: 'The dependency you need is deprecated and unmaintained.',
    advice: 'git revert HEAD. Log off. Rest.',
  },
]

const serif = "'Cormorant Garamond', Georgia, serif"

function Divider() {
  return (
    <div style={{ width: '100%', height: '1px', background: '#e2d4b8', margin: '0' }} />
  )
}

function Section({ label, text, color }) {
  return (
    <div style={{ padding: '9px 14px' }}>
      <p style={{ fontFamily: serif, fontSize: '11px', color, marginBottom: '4px', fontWeight: 500 }}>
        {label}
      </p>
      <p style={{ fontSize: '10.5px', color: '#5a5040', lineHeight: 1.75, fontFamily: 'system-ui, sans-serif' }}>
        {text}
      </p>
    </div>
  )
}

export default function App() {
  const [fortune, setFortune] = useState(null)
  const [phase, setPhase] = useState('idle')

  function draw() {
    if (phase === 'shaking') return
    setPhase('shaking')
    setFortune(null)
    setTimeout(() => {
      const picked = FORTUNES[Math.floor(Math.random() * FORTUNES.length)]
      setFortune(picked)
      setPhase('revealed')
    }, 900)
  }

  function reset() {
    setPhase('idle')
    setFortune(null)
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-8">

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/shrine.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(3px)',
          transform: 'scale(1.03)',
        }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(8, 6, 18, 0.45)' }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 p-4">

        {/* Title */}
        <div className="text-center">
          <p style={{ color: 'rgba(255,240,210,0.5)', fontSize: '10px', letterSpacing: '0.42em', fontFamily: 'system-ui, sans-serif', marginBottom: '8px' }}>
            OMIKUJI FOR DEVS
          </p>
          <h1 style={{ fontFamily: serif, fontSize: '56px', fontWeight: 400, color: '#fdf0d0', letterSpacing: '0.12em', lineHeight: 1, textShadow: '0 0 40px rgba(255,180,80,0.35), 0 2px 8px rgba(0,0,0,0.6)' }}>
            御神籤
          </h1>
        </div>

        {/* Slip */}
        <div
          className={`slip select-none overflow-hidden
            ${phase === 'shaking' ? 'slip-shaking' : ''}
            ${phase === 'idle' ? 'cursor-pointer' : ''}
          `}
          style={{
            width: '192px',
            background: 'linear-gradient(to bottom, #fdf8ee, #f7efdc)',
            borderRadius: '2px',
            boxShadow: '0 12px 48px rgba(0,0,0,0.65), 0 2px 8px rgba(0,0,0,0.4)',
          }}
          onClick={phase === 'idle' ? draw : undefined}
        >

          {/* ── IDLE / SHAKING STATE ── */}
          {phase !== 'revealed' && (
            <>
              {/* Header */}
              <div style={{ background: '#c0392b', padding: '10px 0', textAlign: 'center' }}>
                <p style={{ fontFamily: serif, color: 'rgba(255,255,255,0.75)', fontSize: '9px', letterSpacing: '0.35em' }}>DEV SHRINE</p>
                <p style={{ fontFamily: serif, color: '#fff', fontSize: '22px', fontWeight: 400, lineHeight: 1.1 }}>御神籤</p>
              </div>

              {/* Body */}
              <div style={{ padding: '32px 0 28px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', minHeight: '220px', justifyContent: 'center' }}>
                <span style={{ fontFamily: serif, fontSize: '80px', color: '#ecdcc0', fontWeight: 300, lineHeight: 1 }}>御</span>
                {phase === 'idle' && (
                  <p style={{ color: '#c0a880', fontSize: '9px', letterSpacing: '0.35em', fontFamily: 'system-ui, sans-serif' }}>TAP TO DRAW</p>
                )}
              </div>
            </>
          )}

          {/* ── REVEALED STATE ── */}
          {phase === 'revealed' && fortune && (
            <div className="slip-reveal">

              {/* Header */}
              <div style={{ background: fortune.color, padding: '10px 0', textAlign: 'center' }}>
                <p style={{ fontFamily: serif, color: 'rgba(255,255,255,0.7)', fontSize: '9px', letterSpacing: '0.35em' }}>DEV SHRINE</p>
                <p style={{ fontFamily: serif, color: '#fff', fontSize: '22px', fontWeight: 400, lineHeight: 1.1 }}>御神籤</p>
              </div>

              {/* Fortune level */}
              <div style={{ padding: '14px 0 12px', textAlign: 'center' }}>
                <p style={{ color: '#a09070', fontSize: '9px', letterSpacing: '0.35em', fontFamily: 'system-ui, sans-serif', marginBottom: '4px' }}>
                  運勢
                </p>
                <p style={{ fontFamily: serif, fontSize: '52px', color: fortune.color, lineHeight: 1, fontWeight: 400 }}>
                  {fortune.level}
                </p>
                <p style={{ color: '#b8a480', fontSize: '9px', letterSpacing: '0.22em', marginTop: '4px', fontFamily: 'system-ui, sans-serif' }}>
                  {fortune.levelEn} · {fortune.luck}
                </p>
              </div>

              <Divider />
              <Section label="全体運" text={fortune.overall} color={fortune.color} />
              <Divider />
              <Section label="仕事運" text={fortune.work} color={fortune.color} />
              <Divider />
              <Section label="学問運" text={fortune.study} color={fortune.color} />
              <Divider />

              {/* Advice */}
              <div style={{ padding: '10px 14px 14px', textAlign: 'center' }}>
                <p style={{ color: '#a09070', fontSize: '9px', letterSpacing: '0.35em', fontFamily: 'system-ui, sans-serif', marginBottom: '5px' }}>助言</p>
                <p style={{ fontSize: '11px', color: '#7a6a50', fontStyle: 'italic', fontFamily: serif }}>
                  {fortune.advice}
                </p>
              </div>

            </div>
          )}
        </div>

        {/* Buttons */}
        {phase === 'idle' && (
          <button onClick={draw} style={{ border: '1px solid rgba(255,240,200,0.6)', padding: '11px 32px', fontSize: '12px', letterSpacing: '0.2em', color: 'rgba(255,240,200,0.9)', background: 'rgba(0,0,0,0.25)', cursor: 'pointer', fontFamily: 'system-ui, sans-serif', backdropFilter: 'blur(4px)' }}>
            Draw Fortune →
          </button>
        )}
        {phase === 'revealed' && (
          <button onClick={reset} style={{ border: '1px solid rgba(255,240,200,0.4)', padding: '11px 32px', fontSize: '12px', letterSpacing: '0.2em', color: 'rgba(255,240,200,0.7)', background: 'rgba(0,0,0,0.25)', cursor: 'pointer', fontFamily: 'system-ui, sans-serif', backdropFilter: 'blur(4px)' }}>
            Draw Again →
          </button>
        )}

      </div>
    </div>
  )
}
