import '../styles/header.css'
import logo from '../resources/logo.svg'
import heart from '../resources/heart-logo.svg'
import cart from '../resources/cart-logo.svg'
import lk from '../resources/lk-logo.svg'
import {Link} from "react-router-dom";

export default function Header({setIsCartOpen}) {
    return(
        <header className="header">
            <nav className="header__nav">
                <ul className="header__list">
                    <li><Link to='/Catalog' className='link'>Каталог</Link></li>
                    <li><a>О нас</a></li>
                    <li><a>Доставка и оплата</a></li>
                </ul>
                <Link to='/'className='header__logo link'>
                    <img src={logo} className='header__logo-img'/>
                </Link>
                <ul className="header__list solo">
                    <li><a>Полезное</a></li>
                </ul>
                <div className="header__buttons">
                    <button>
                        <img src={heart} className='header__button'/>
                    </button>
                    <button>
                        <img src={cart} className='header__button' onClick={() => {setIsCartOpen(true)}}/>
                    </button>
                </div>
                    <button className='button lk'>
                        <img src={lk} className='header__button'/>
                    </button>
            </nav>
        </header>
    );
};