import { useState } from "react"

function UserCard({name, age, isOnline}){

    const [isVisible, setIsVisible] =
     useState(false);

    return (
        <>
            <hr/>
            <ul>
                <li>{name} 
            <button
                onClick={()=>
                    setIsVisible(!isVisible)
                }
            >Cambiar</button></li>
                <li>{age}</li>
            <li>
                {isVisible && "MENSAJE !!!"}
            </li>
<li>{isOnline ? "Activo" : "NO"}</li>
            </ul>
            <hr/>
        </>
    )
}

export default UserCard