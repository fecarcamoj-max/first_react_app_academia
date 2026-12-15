import { Link } from "react-router-dom"

function Navbar() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/content">Content</Link>
        </nav>
    )
}
export default Navbar