import cross from '../resources/cross.svg'
import cardImg from '../resources/cardImg.webp'
import '../styles/cart.css'
import {useDispatch, useSelector} from "react-redux";
import {addProduct, deleteProduct, deleteAll} from "./redux/cart/cartSlice.js";

function CartItem({p}) {
    const dispatch = useDispatch();
     return(
         <div className='cart__item'>
             <img src={cardImg} className='cart__item-img' alt='product'/>
             <div className='cart__item-title'>
                 <div>
                     <p>{p.title}</p>
                 </div>
                 <div>
                     <p className='cart__item-title-weight'>Вес: {p.weight}</p>
                 </div>
             </div>
             <div className='cart__item-count'>
                 <button className='cart__item-count-button' onClick={() => {dispatch(deleteProduct(p))} }>-</button>
                 <p >{p.count}</p>
                 <button className='cart__item-count-button' onClick={() => dispatch(addProduct(p))}>+</button>
             </div>
             <p className='cart__item-price'>{p.price*p.count} р.</p>

             <button className='cart__item-delete'>
                 <img src={cross} className='cart__item-delete-img' alt='delete' onClick={() => dispatch(deleteAll(p))}/>
             </button>
         </div>
     )
}

export default function Cart({isOpen, onClose}) {
    const state = useSelector(state => state.cart);

    return (
        <div className={`cart ${isOpen ? 'open' : ''}`}>
            <button className='cart__close'
                onClick={() => {onClose()}}>
                <img src={cross} className='cart__close-img' alt='close'/>
            </button>
            <h1 className='cart__title'>Ваш заказ</h1>
            <div className='cart__products'>
                {state.items.length? state.items.map(p => <CartItem p={p} key={p.id}/>) : <p>Корзина пустая</p>}
            </div>
            <p className='cart__price'>
                {/*Сумма: {total}*/}
            </p>
            <button className='cart__button'>
                <p>Оформить заказ</p>
            </button>
        </div>
    )
}