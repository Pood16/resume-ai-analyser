import {Link} from 'react-router'




const Header = () => {
    return (

            <nav className="navbar">
                <Link to="/" className="text-2xl font-bold text-gradient">RESUMIND</Link>
                <Link to="/uplaod" className="primary-button w-fit">Upload Resume</Link>
            </nav>

    )
}
export default Header;