import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Timer from "../components/Timer"

function Content(){

    const [count, setCount] = useState(0);
    const [valor, setValor] = useState(false);
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "Light";
    });

    // Mount
    useEffect(() => {
        console.log("Componente montado por una sola vez");
    }, []); // [] ARREGLO DE DEPENDENCIA, DEPENDECY ARRAY. -> se ejecuta una sola vez. mount - 1era vez into page.

    // Pueden haber varios useEffects por componente/página.

    useEffect(()=>{
        console.log("Hola Mundo desde el useEffect");
    }); // Sin dependency array => Se ejecuta después de cada render del componente.

    // Update
    useEffect(() =>{
        alert("valor ha sido cambiado "+valor);
        document.title = `CT cl: ${count}`
        /**
         * Código JavaScript que se va a ejecutar cada vez que el dependency array lo diga.
         */
    }, [valor]); // Se ejecuta cuando setValor cambia el value de valor. N valores los que cambien.
    // valor = prioridad 1, valor2 = prioridad2,...valorN = prioridadN.
    // dependency array = OBJETO JSON. = Persona completa.

    useEffect(() => {
        function handleResize() {
            console.log("W: "+ window.innerWidth+" H: "+window.innerHeight)
        }

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    useEffect(() => {
        alert("Tema actual "+theme)
        localStorage.setItem("theme", theme)
    }, [theme])

    return (
    <>
        <p>Contenido</p>
        <button onClick={() => {
            // setValor(false) // No funciona porque no cambia el value de la variable valor.
            setCount(count + 1)
            setValor(!valor)
        }}>Cambiar valor</button>

        <button onClick={()=>{
            setTheme("Light")
        }}>Tema Light</button>

        <button onClick={()=>{
            setTheme("Dark")
        }}>Tema Dark</button>

        <Link to="/">Volver al Home</Link>
        <Timer />
    </>)
}

export default Content;