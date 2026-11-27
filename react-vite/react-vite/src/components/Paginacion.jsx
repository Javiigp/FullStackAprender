
//Pongo parametros para esta funcion . Para ello los pongo entre {}

export function Paginacion({currentPage, totalPages, onPageChange}){

  //Array From lo que hace crear un array [...] con el numero de elementos que le demos . Por ejemplo si digo Array.from({length:2}) me crea [undefined,undefined] 
  // . Basicamente una lista con dos elementos

  //Si hago Array.from({length:10} , (_,index) => index); esto lo que hace es crear una lista [0,1,2,3,4,5,6,7,8,9] .
  //(_,index) => index) . Esto es una funcion dentro del array from que lo que hace es tienes dos parametros ,(valor,indice) , valor no nos interesa por eso ponemos "_" , el indice es la posicion
  //actual . Entonces decimes con el array que devuelva una lista de 10 elementos en los que los ementos son los indices
  const pages = Array.from({length:totalPages} , (_,index) => index +1)
  //El indice +1 es porque la paginacion va de 1,2,3,4... y no de 0,1,2,3...

  //Esto es para que si estas en la ultima o en la primera pagina no te deje dar hacia adelante o hacia atras

  const isFirstPage = currentPage === 1
  const isLastPage = currentPage === totalPages
  //Si es la primera pagina entonces hacer pointerEvent none y que casi no tenga opacidad
  const stylePrevButton = isFirstPage ? { pointerEvents : "none" , opacity: 0.5} : {}
  const styleNextButton = isLastPage ? { pointerEvents : "none" , opacity: 0.5} : {}

  //Esto esque si le deamos a la flechita hacia atras tenemos que ir a la pagina anterior si no es la primera pagina
  const handlePrevClick = (event) => {
    //Esto es para quitar los efectods por defecto de los eventos . Esto se hace porque si pulsas un a normalmente se suele reiniciar la pagina y nosotros no queremos eso 
    event.preventDefault()
    if(!isFirstPage){
      //Pongo el onPageChange porque si no lo pones como funcion en react no se guarda el resultado
      onPageChange(currentPage - 1)
    }
  }

  const handleNextClick = (event) => {
    //Esto es para quitar los efectods por defecto de los eventos . Esto se hace porque si pulsas un a normalmente se suele reiniciar la pagina y nosotros no queremos eso 
    event.preventDefault()
    if(!isLastPage){
      onPageChange(currentPage + 1)
    }
  }

  return(
    <section className="nav">

          <nav>

            <ul>

              {/*Con el style llamo al const con ese style */}
              <li style={stylePrevButton}>
                <a href="#" onClick={handlePrevClick} >{"<"}</a>
              </li>

              {/*Aqui van las paginas , lo de <a href="">{"1"}</a> etc */}

              {/*Para llamar a aglo de javascript en jsx es con {loquesea} */}
              {/* Esto es como lo de las cartas . Es crear un bucle for para que se creen automaticamente en lugar de tener que crear 9 "a" o los que sean */}
              {pages.map(page => (

                //li class="is-active"><a href="">1</a></li>   
                
                <li key={page}
                     //Esto lo que hace esque digo que el className si currentPage es igual a la pagina entonces se llame is-active para lo del css , si no (":") entonces el className es una
                    //cadena de texto vacia para que no lo detecte el css
                    className={currentPage === page ? 'is-active' : ''}
                >
                    <a href="#">
                      {/*Aqui pngo el valor de la pagina */}    
                    {page}
                    </a>
                </li>               

              ))}

              <li style={styleNextButton}>
                <a href="#" onClick={handleNextClick}>{">"}</a>
              </li>

            </ul>

          </nav>

        </section>
  )
}