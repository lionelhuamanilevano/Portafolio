import { useEffect, useState } from 'react'

// Rota entre los textos del arreglo haciendo efecto typewriter.
// velocidad en ms por caracter, pausa en ms antes de borrar.
export default function useTypewriter(textos, velocidad = 70, pausa = 1800) {
  const [display, setDisplay] = useState('')
  const [indice, setIndice] = useState(0)
  const [escribiendo, setEscribiendo] = useState(true)

  useEffect(() => {
    const texto = textos[indice]
    let timeout

    if (escribiendo) {
      if (display.length < texto.length) {
        timeout = setTimeout(() => setDisplay(texto.slice(0, display.length + 1)), velocidad)
      } else {
        timeout = setTimeout(() => setEscribiendo(false), pausa)
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), velocidad / 2)
      } else {
        setIndice((i) => (i + 1) % textos.length)
        setEscribiendo(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [display, escribiendo, indice, textos, velocidad, pausa])

  return display
}
