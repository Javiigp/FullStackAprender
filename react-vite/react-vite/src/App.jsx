import './empleos.css'
//Aqui importo el componente header . Pongo entre {} el nombre de la funcion que queremos exportar de Header
import {Header} from './components/Header'
import {Footer} from './components/Footer'
import {Paginacion} from './components/Paginacion'
import {Buscador} from './components/Buscador'
import {Cards} from './components/Cards'
//Si quisiera importar una funcion cards de otro componente pues para que no se repita y de error cambio el nombre desde aqui con as. Digo importame la funcion cards pero con nombre CardsBig
//import {Cards as CardsBig} from './components/Cards'
function App() {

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

        <Paginacion currentPage = {5} totalPages = {8}/>

        <hr className="hr" />

        <Footer />

      </main>
    </>
  )
}

export default App