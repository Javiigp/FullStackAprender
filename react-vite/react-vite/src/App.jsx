import './empleos.css'
//Aqui importo el componente header . Pongo entre {} el nombre de la funcion que queremos exportar de Header
import {Header} from './components/Header'
import {Footer} from './components/Footer'
import {Paginacion} from './components/Paginacion'
import {Buscador} from './components/Buscador'
import {Cards} from './components/Cards'
import { useState } from 'react'

//Si quisiera importar una funcion cards de otro componente pues para que no se repita y de error cambio el nombre desde aqui con as. Digo importame la funcion cards pero con nombre CardsBig
//import {Cards as CardsBig} from './components/Cards'
function App() {

  // esto es un [pagina_actual , cambiar_pagina] entonces digo que pagina actual es current page y que setCurrent page es la pagina a la que quiero cambiar
  //El useState(1) lo que hace es poner el currentPage a 1
  const [currentPage, setCurrentPage] = useState(1)

  // Aquí pongo el HTML, pero realmente en React esto se llama JSX
  return (
    <>
      
      {/* Con esto llamo al componente header para mostrarlo */}
      <Header />

      <hr />

      <main>

        <div className="titulo">
          <h2>Encuentra tu próximo trabajo</h2>
          <h5>
            Explora miles de oportunidades en el sector tecnológico
          </h5>
        </div>

        <Buscador />

        <Cards />

        {/* LLamo a paginacion con los props poniendole como currentPage el currentPage , en total pages los que quiera y en OnPageChange que es la funcion que he creado le pongo setCurrentPage
        que es la pagina a la que quiero cambiar */}
        <Paginacion currentPage={currentPage} totalPages={10} onPageChange = {setCurrentPage}/>

        <hr className="hr" />

        <Footer />

      </main>
    </>
  )
}

export default App