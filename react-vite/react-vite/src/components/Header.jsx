export function Header(){
  return (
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
  )
}