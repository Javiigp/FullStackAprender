

//Crear aqui un componente para las cartas e importarlo y usarlo en app.jsx

//El export es para que se exporte en el app.jsx
export function Cards(){
  return (
    //Si no pongo el fragment me da error porque estaria devolviendo un div y un h2 . Para ello se puede meter todo en un section pero es mejor poner un fragment y yasta ya que asi no añades
    //sections , divs o lo que sea . Esto es sobretodo para el codigo fuente . En lugar de poner Fragment mejor hacerlo con <> que es lo mismo , es una abreviatura
    <>
    <h2 className="resultado">
          Resultados de búsqueda
    </h2>

    {/* Aquí van los datos */}

    <div className="tarjetas">

    </div>
    </>
  )
}