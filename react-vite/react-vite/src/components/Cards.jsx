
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

/*const container = document.querySelector(".tarjetas")

//Para poner la ruta pongo "../ruta"
fetch("../javascript/data.json")

    //cuando fetch termine te da una respueste pero no son los datos del json todavia
    .then((response) =>{
        //esto bascicamente transforma los datos del ./data.json en un objeto json 
        //para que lo podamos usar con javascript
        return response.json()
    })

    //aqui el datos ya tiene los datos y lo que hago es mostrarlos
    .then((datos) => {
        console.log(datos)
        //Le pongo el slice para que solo muestre los 3 primeros
        //Si quiero mostrar todos seria datos.forEach()
        datos.forEach(dato => {
            //creo un article
            const article = document.createElement("article")
            //poner el nombre de la clase al article
            article.className = "clase-article"
            
            //Con article.innerHTML lo que hago es dentro de el article que he creado pues
            //mete este codigo html

            //Meto los datos con ${dato.} . Tengo que mirar el json para ver los atributos
            article.innerHTML = 
            `<div>
                <h3>${dato.titulo}</h3>
                <h5>${dato.empresa} | ${dato.ubicacion}</h5>
                <p>${dato.descripcion}</p>
            </div>
            <button type="submit" class="button-apply">Aplicar</button>`

            //si no lo haces con las comillas estas ` ` no funciona

            //Con esto digo que al div donde lo voy a meter que le añada el article con los datos
            container.appendChild(article)
        })
    })
 */