import './empleos.css'

function App() {

  // Aquí pongo el HTML, pero realmente en React esto se llama JSX
  return (
    <>
      <header>

        <nav>

          {/* Junto el nav con el h2 porque aparecen juntos */}

          <h2>
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>

            DevJobs
          </h2>

          <div>
            <a href="/html/index.html">Inicio</a>
            <a href="/html/empleos.html">Empleos</a>
            <a href="">Empresas</a>
            <a href="">Salarios</a>
          </div>

        </nav>

        {/* Separo el nav del div porque en el header aparecen separados */}

        <div>
          <button>Subir CV</button>
          <img src="/utiles/usuario.png" alt="" />
        </div>

      </header>

      <hr />

      <main>

        <div className="titulo">
          <h2>Encuentra tu próximo trabajo</h2>
          <h5>
            Explora miles de oportunidades en el sector tecnológico
          </h5>
        </div>

        <section className="buscador">

          <form role="search" id="form-submit">

            <div>

              {/* Icono de la lupa */}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-search"
              >
                <path
                  stroke="none"
                  d="M0 0h24v24H0z"
                  fill="none"
                />

                <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />

                <path d="M21 21l-6 -6" />
              </svg>

              <input
                type="text"
                id="input-id"
                placeholder="Buscar trabajos, empresas o habilidades"
              />

            </div>

          </form>

          <div className="selects">

            <label>

              <select name="Tecnology" id="tecnologys">

                {/*
                  El primero, como es el nombre de las opciones,
                  no le ponemos nada en value
                */}

                <option value="">Tecnología</option>
                <option value="react">React</option>
                <option value="nodejs">Node.js</option>

              </select>

            </label>

            <label>

              <select name="location" id="location">

                <option value="">Ubicación</option>
                <option value="ciudad de méxico">
                  Ciudad de México
                </option>
                <option value="guadalajara">Guadalajara</option>
                <option value="remoto">Remoto</option>
                <option value="monterrey">Monterrey</option>

              </select>

            </label>

            <label>

              <select name="contract-type" id="contract-type">

                <option value="">Tipo de contrato</option>
                <option value="practicas">Prácticas</option>
                <option value="largo">Largo</option>

              </select>

            </label>

            <label>

              <select
                name="experience-level"
                id="experience-level"
              >

                <option value="">
                  Nivel de experiencia
                </option>

                <option value="junior">Junior</option>
                <option value="senior">Senior</option>

              </select>

            </label>

          </div>

        </section>

        <h2 className="resultado">
          Resultados de búsqueda
        </h2>

        {/* Aquí van los datos */}

        <div className="tarjetas">

        </div>

        <section className="nav">

          <nav>

            <ul>

              <li>
                <a href="">{"<"}</a>
              </li>

              <li className="is-active">
                <a href="">1</a>
              </li>

              <li>
                <a href="">2</a>
              </li>

              <li>
                <a href="">3</a>
              </li>

              <li>
                <a href="">4</a>
              </li>

              <li>
                <a href="">5</a>
              </li>

              <li>
                <a href="">{">"}</a>
              </li>

            </ul>

          </nav>

        </section>

        <hr className="hr" />

        <footer>
          <small>
            &copy; 2025 DevJobs. Todos los derechos reservados.
          </small>
        </footer>

      </main>
    </>
  )
}

export default App