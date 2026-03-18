import hero_title from '../resources/hero-title.svg'
import hero_img from '../resources/hero-back.svg'
import '../styles/hero.css'
import {useNavigate} from "react-router";

export default function Hero() {
    const navigate = useNavigate();
    return (
      <div className="hero">
        <img src = {hero_img}   className='hero__img'/>
        <img src = {hero_title} className="hero__title"/>
        <p className='hero__subtitle'>натуральный корм и лакомства для ваших домашних питомцев</p>
        <button className='hero__button' onClick={() => navigate('/Catalog')}>
            <p className='hero__button-text'>В каталог</p>
        </button>
      </div>
    );
}