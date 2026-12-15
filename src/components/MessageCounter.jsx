import { useState } from "react";

function MessageCounter(){

    const [counter, setCounter] = useState(0);

    function incremento(){
        setCounter(counter+1);
    }
    return (
        <>
            <button
                onClick={incremento}
            >
                NO Leídos {counter}
            </button>
            { /* Funcion anónima en React */ }
            <button 
                onClick={() => setCounter(0)}
            >
                RESET 0 - LEER TODO.
            </button>
        </>
    )
}

export default MessageCounter;