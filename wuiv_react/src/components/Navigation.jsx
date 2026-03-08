import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <nav>
            <div className="nav-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/add-exercise" className="nav-link">Add Exercise</Link>
            </div>
        </nav>
    );
}

export default Navigation;