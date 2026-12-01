import { useState } from "react"

function ToggleMessage() {
// isVisible es true o false
// Siempre parte en false.
const [isVisible, setIsVisible] 
        = useState(false)

function toggle() {
    // false => !false = true
    // true => !true = false
    setIsVisible(!isVisible)
}

return (
    <>
        <button onClick={toggle}>Toggle
        </button>
        {/* isVisible en un inicio 
        es falso
        // Hello! viene desde el servidor.
        */}
        {isVisible && <p>Hello!</p>}
    </>
)
}
export default ToggleMessage