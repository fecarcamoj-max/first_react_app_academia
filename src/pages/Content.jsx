import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Content(){

    const [count, setCount] = useState(0);
    const [valor, setValor] = useState(false);

    useEffect(() => {
        console.log("Componente montado por una sola vez");
    }, []); // [] ARREGLO DE DEPENDENCIA, DEPENDECY ARRAY. -> se ejecuta una sola vez. mount - 1era vez into page.

    // Pueden haber varios useEffects por componente/página.

    useEffect(()=>{
        console.log("Hola Mundo desde el useEffect");
    }); // Sin dependency array => Se ejecuta después de cada render del componente.

    useEffect(() =>{
        alert("valor ha sido cambiado "+valor);
        document.title = `CT cl: ${count}`
        /**
         * Código JavaScript que se va a ejecutar cada vez que el dependency array lo diga.
         */
    }, [valor]); // Se ejecuta cuando setValor cambia el value de valor. N valores los que cambien.
    // valor = prioridad 1, valor2 = prioridad2,...valorN = prioridadN.
    // dependency array = OBJETO JSON. = Persona completa.

    return (
    <>
        <p>Contenido</p>
        <button onClick={() => {
            // setValor(false) // No funciona porque no cambia el value de la variable valor.
            setCount(count + 1)
            setValor(!valor)
        }}>Cambiar valor</button>
        <Link to="/">Volver al Home</Link>
    </>)
}

export default Content;