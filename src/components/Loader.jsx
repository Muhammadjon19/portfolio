import { useState, useEffect } from 'react'

export default function Loader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1
      })
    }, 20) // 20ms * 100 = 2 soniya

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loader-overlay">
      <div className="loader-content">
        <p className="loader-name">Muhammadjon</p>
        <div className="loader-bar-wrap">
          <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="loader-percent">{progress}%</p>
      </div>
    </div>
  )
}
