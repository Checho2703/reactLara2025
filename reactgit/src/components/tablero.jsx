import React, { Fragment, use, useRef, useState } from "react";
import { v4 as uuid } from "uuid";
import { PostIt } from "./postit.jsx";


export function Tablero() {

    const [ListadoPostIt, setPostIt] = useState([
        { id: 1, titulo: "Jugar", descripcion: "Rankear en en el lolsito pirata (MLBB)" },
        { id: 2, titulo: "Cocinar", descripcion: "Hacer comida para mañana" },
        { id: 3, titulo: "Estudiar", descripcion: "Estudiar pa certamen de React épico" },
        { id: 4, titulo: "Entrenar", descripcion: "ir al gym para un verano sin polera" }
    ]);

    const inputPostItTitulo = useRef();
    const inputPostItDescripcion = useRef();

    const agregarPostIt = (e) => {
        const titulo = inputPostItTitulo.current.value;
        if (titulo.trim() === "") {
            alert("El titulo no puede estar vacio");
            return;
        }
        const descripcion = inputPostItDescripcion.current.value;
        if (descripcion.trim() === "") {
            alert("La descripcion no puede estar vacia");
            return;
        }
        setPostIt((prevPostIt) => {
            const nuevoPostIt = {
                id: uuid(),
                titulo,
                descripcion
            }
            inputPostItDescripcion.current.value = "";
            inputPostItTitulo.current.value = "";
            return [...prevPostIt, nuevoPostIt];
        })
    }

    const eliminarPostIt = (id) => {
        setPostIt((prevPostIt) => prevPostIt.filter((postit) => postit.id !== id));
    }

    return (
        <Fragment>
            <div className="tablero">
                <h1>Post It Simulator!</h1>

                <div className="d-flex align-items-center gap-2 mb-3 w-75">
                    <input type="text" className="form-control" placeholder="Titulo" ref={inputPostItTitulo}></input>
                    <input type="text" className="form-control" placeholder="Descripcion" ref={inputPostItDescripcion}></input>
                    <button type="button" className="btn btn-dark text-nowrap" onClick={agregarPostIt}>Agregar Post It</button>
                </div>
                
                <ul>
                    {ListadoPostIt.map((postit) => (
                        <PostIt 
                            key={postit.id} 
                            props={postit}
                            funcionEnviada={eliminarPostIt}
                        ></PostIt>
                    ))}
                </ul>
            </div>
        </Fragment>
    );
}