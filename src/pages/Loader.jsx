import React, { useEffect, useState } from 'react'

function Loader({ onFinish }) {
  const [text, setText] = useState('')
  const fullText = '$ starting portfolio...'

  useEffect(() => {
    let i = 0
    const typing = setInterval(() => {
      setText(fullText.slice(0, i + 1))
      i++
      if (i === fullText.length) {
        clearInterval(typing)
        setTimeout(onFinish, 500)
      }
    }, 40)
    return () => clearInterval(typing)
  }, [])

  return (
    <div className="loader">
      <p className="loader-text">{text}<span className="cursor-blink">|</span></p>
    </div>
  )
}

export default Loader