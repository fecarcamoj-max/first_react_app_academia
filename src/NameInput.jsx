import { useState } from "react";
function NameInput() {
    
    const [name, setName] = useState("");
    
    function handleChange(event) {
        console.log("Evento:::::. ")
        console.log(event);
        setName(event.target.value);
    }

    return (
    <>
        <input
        value={name}
        onChange={handleChange}
        />
        <p>Hello {name}</p>
    </>
    );
}
export default NameInput;