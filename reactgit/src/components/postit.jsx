import React from "react";

export function PostIt({props, funcionEnviada}) {
    return (
        <li className="col-xs-12 post-it">
            <div>
                <h2>{props.titulo}</h2>
                <p>{props.descripcion}</p>
                <button onClick={() => funcionEnviada(props.id)} className="close">X</button>
            </div>
        </li>
    );
}