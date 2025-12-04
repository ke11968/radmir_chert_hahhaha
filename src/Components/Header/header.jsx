import React from 'react';
import './header.css';


function Header() {
return (
    <header className="header">
        <div className="header__logo">MyLogo</div>
            <nav className="header__nav">
                <a className="header__link" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1">Home</a>
                <a className="header__link" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1">About</a>
                <a className="header__link" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1">Services</a>
            </nav>
        <button className="header__btn">Sign in</button>
    </header>
);
}


export default Header;