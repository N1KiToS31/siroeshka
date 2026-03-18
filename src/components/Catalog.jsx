import '../styles/catalog.css'
import ProductList from './productCard.jsx'
import '../styles/productCard.css'
import '../styles/productList.css'

export default function Catalog() {
    return (
        <div className="catalog">
            <div className='catalog-items'>
                <ProductList/>
            </div>
        </div>
    );
}