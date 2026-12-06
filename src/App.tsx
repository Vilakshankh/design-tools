import { DialRoot, useDialKit } from 'dialkit'
import 'dialkit/styles.css'

function App() {
  const v = useDialKit(
    'Aurix',
    {
      text: 'The quick brown fox jumps over the lazy dog',
      typography: {
        fontSize: [96, 12, 320, 1],
        weight: [0, 0, 3, 0.1],
        lineHeight: [1.1, 0.7, 2.5, 0.01],
        letterSpacing: [0, -0.1, 0.5, 0.005],
        wordSpacing: [0, -0.2, 1, 0.01],
        align: { type: 'select', options: ['left', 'center', 'right'] },
        case: {
          type: 'select',
          options: ['none', 'uppercase', 'lowercase', 'capitalize'],
        },
      },
      colors: {
        background: '#f4f1ea',
        text: '#111111',
      },
    },
    { id: 'aurix', persist: true },
  )

  const t = v.typography

  return (
    <>
      <main
        className="stage"
        style={{ backgroundColor: v.colors.background, color: v.colors.text }}
      >
        <p
          style={{
            fontSize: t.fontSize,
            lineHeight: t.lineHeight,
            letterSpacing: `${t.letterSpacing}em`,
            wordSpacing: `${t.wordSpacing}em`,
            textAlign: t.align as 'left' | 'center' | 'right',
            textTransform: t.case as 'none' | 'uppercase' | 'lowercase' | 'capitalize',
            // Aurix ships only a Regular cut, so "weight" thickens strokes.
            WebkitTextStroke: t.weight > 0 ? `${t.weight}px currentColor` : undefined,
          }}
        >
          {v.text}
        </p>
        <p className="meta" style={{ textAlign: t.align as 'left' | 'center' | 'right' }}>
          Aurix Regular · {t.fontSize}px / {t.lineHeight}
        </p>
      </main>
      <DialRoot productionEnabled />
    </>
  )
}

export default App
