import cardImg from '../resources/cardImg.webp'
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {addProduct} from "./redux/cart/cartSlice.js";
import {fetchProducts} from "./redux/catalog/catalogSlice.js";




function ProductCard({p}) {
    const [favourite, setFavourite] = useState(false);
    function handleClick() {
        setFavourite(!favourite);
    }
    const dispatch = useDispatch();


    return(
        <div className="product-card">
            <div className="product-card__container">
                <img src = {cardImg} className='product-card__img'/>
                <button className={`product-card__favourite ${favourite? 'pop' : ''}`} onClick={handleClick}>
                    <svg width="22" height="20" viewBox="0 0 22 20"  xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.37 18.46C11.03 18.58 10.47 18.58 10.13 18.46C7.23 17.47 0.75 13.34 0.75 6.34C0.75 3.25 3.24 0.75 6.31 0.75C8.13 0.75 9.74 1.63 10.75 2.99C11.76 1.63 13.38 0.75 15.19 0.75C18.26 0.75 20.75 3.25 20.75 6.34C20.75 13.34 14.27 17.47 11.37 18.46Z"
                              stroke={favourite? '#fbb417' : '#7F3078'}
                              fill={favourite? '#fbb417' : 'white'}
                              stroke-width="1.5"
                              stroke-linecap="round"
                              stroke-linejoin="round"/>
                    </svg>
                </button>
                <div className='product-card__title'>{p.title}, {p.weight}</div>
                <p className='product-card__price'>{p.price} р.</p>
            </div>
            <div className='product-card__buttons'>
                <button className='product-card__buttons-toCart' onClick={() => {dispatch(addProduct(p))}}>
                    <p className='product-card__buttons-title'>В корзину</p>
                </button>
                <button className='product-card__buttons-moreDetails'>
                    <p className='product-card__buttons-title'>Подробнее</p>
                </button>
            </div>
        </div>
    )
};

export default function ProductList() {
    const dispatch = useDispatch();
    const state = useSelector(state => state.catalog);
    useEffect(() => {
        dispatch(fetchProducts())
    },[dispatch])

    return (
        <div className="productList">
            {
                state.items.map(p => <ProductCard p={p} key={p.id}/>)
            }
        </div>
    )
}