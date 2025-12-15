import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-blue-600 p-4">
        <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-white text-xl font-bold">
            Roblox Nexus
            </Link>
            <div className="space-x-4">
            <Link to="/" className="text-white hover:text-gray-200">Beranda</Link>
            <Link to="/forum" className="text-white hover:text-gray-200">Forum</Link>
            <Link to="/events" className="text-white hover:text-gray-200">Event</Link>
            <Link to="/developer" className="text-white hover:text-gray-200">Developer Hub</Link>
            <Link to="/login" className="text-white hover:text-gray-200">Login</Link>
            <Link to="/register" className="text-white hover:text-gray-200">Register</Link>
            </div>
        </div>
        </nav>
    );
};

export default Navbar;
