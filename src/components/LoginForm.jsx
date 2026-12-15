import { useState } from "react"

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e) {
        e.preventDefault() // Prevenir de que se actualice la página.
        console.log(email)
        
        if (email === "") {
            alert("Email is required")
            return
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            />
            <input 
            value={password}
            onChange={e => setPassword(e.target.value)}
            />
            <button type="submit">Submit</button>
        </form>
    )
}

export default LoginForm;