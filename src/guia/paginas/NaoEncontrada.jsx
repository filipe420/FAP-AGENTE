import React from 'react'
import { Link } from 'react-router-dom'
import { Cabecalho } from '../ui.jsx'

export default function NaoEncontrada() {
  return (
    <Cabecalho icone="Compass" titulo="Página não encontrada">
      <p>Esse endereço não existe no guia. <Link to="/guia" className="g-link">Voltar ao início do guia</Link> ou use a busca (Ctrl+K).</p>
    </Cabecalho>
  )
}
