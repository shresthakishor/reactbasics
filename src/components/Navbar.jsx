import Logo from '../assets/images/logo.png'
import './Navbar.css'
export function Navbar(){
    return(
        <>
        <div className="navbar">
            <div className="logo">
            <img src={Logo} alt="" />
            </div>
            <div className="menu">
                <a href="#" className="links">Home</a>
                <a href="#" className="links">About</a>
                <a href="#" className="links">Shop</a>
                <a href="#" className="links">Pages</a>
                <a href="#" className="links">Blog</a>
                <a href="#" className="links">Contact</a>
                <a href="#" className="links"><strong>GET PRO</strong></a>
            </div>
        </div>
        </>
    )
}