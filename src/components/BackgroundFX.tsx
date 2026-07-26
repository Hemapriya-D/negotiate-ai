import { useMemo } from 'react'

interface Star {
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

function useStars(count: number): Star[] {
  return useMemo(() => {
    const stars: Star[] = []
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.6 + 0.4,
        delay: Math.random() * 4,
        duration: 3 + Math.random() * 4,
      })
    }
    return stars
  }, [count])
}

export default function BackgroundFX() {
  const stars = useStars(90)

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-void-900">
      {/* base grid */}
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />

      {/* starfield */}
      <div className="absolute inset-0">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* aurora blobs */}
      <div className="absolute -top-40 left-[8%] h-[32rem] w-[32rem] rounded-full bg-aurora-blue blur-3xl animate-drift-slow" />
      <div className="absolute top-1/3 right-[4%] h-[28rem] w-[28rem] rounded-full bg-aurora-violet blur-3xl animate-drift" />
      <div className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-aurora-blue blur-3xl animate-drift-slow" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,transparent_30%,#050510_85%)]" />
    </div>
  )
}
