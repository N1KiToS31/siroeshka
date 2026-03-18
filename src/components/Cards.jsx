import {useRef, useState} from "react";
import '../styles/cards.css'
import hands from '../resources/hands.svg'
import heart from '../resources/hands+heart.svg'
import quality from '../resources/quality.svg'


export default function Cards() {
    const info = [
        {
            title: 'Надежность',
            logo: hands,
            text: 'Для изготовления продукции используется качественное сырье прошедшее вет. контроль.Миксы составляются согласно рекомендациям вет. диетологов.',
            className: 'nadez'
        },
        {
            title: 'Забота',
            logo: heart,
            text: 'Меньшая вероятность аллергических реакций, поддержка ЖКТ и опорно двигательного аппарата, а также общего настроения и самочувствия. Исключение искусственныхдобавок. Индивидуализация рациона или диеты.',
            className: 'zabota'
        },
        {
            title: 'Качество',
            logo: quality,
            text: 'Только натуральное сырьё от поставщиков c Крымских ферм и Кубани.',
            className: 'quality'
        }
    ];

    const [flippedIndex, setFlippedIndex] = useState(null);
    const cardRef = useRef(null);
    function handleClick(index) {
        setFlippedIndex(flippedIndex === index ? null : index);
    }

    return(
        <div className='cards'>
            {info.map((item, index) => (
                <div className='card' key={index}>
                    <div className={`card__inner ${flippedIndex === index ? 'is_flipped' : ''}`} ref={cardRef}
                         onMouseEnter={() => handleClick(index)}
                         onMouseLeave={() => handleClick(index)}>
                        <div className={`card__face card__face--front ${item.className}`}>
                            <h2 className='card__face--front-title'>{item.title}</h2>
                            <img src={item.logo} className='card__face--front-logo'/>
                        </div>
                        <div className='card__face card__face--back'>
                            <p className='card__face--back-text'>{item.text}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}