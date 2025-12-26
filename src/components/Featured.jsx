import { FaArrowRightLong } from 'react-icons/fa6'
import './Featured.css'
import Card1 from '../assets/images/Books_7.png'
import Card2 from '../assets/images/Books_6.png'
import Card3 from '../assets/images/Books_4.png'
import Card4 from '../assets/images/Books_2.png'
import { ProductCards } from './ProductCards'


export function Featured(){
    const productValues ={
        image : Card1,
        title: "Full Sleeve Tshirt",
        price: 40.00
    }

    const productValues1 ={
        image: Card2,
        title: "Volunteer Half Blue",
        price: 38.00
    }

    const productValues2 ={
        image: Card3,
        title: "Double Yellow Shirt",
        price: 44.00
    }

    const productValues3 ={
        image: Card4,
        title: "Long Belly Gray Pant",
        price: 33.00
    }

    return(
        <>
            <div className="feature_products">
                <div className="feature_top">
                    <div className="feaTitle">
                         <h1 className='feature_title'>Featured Products</h1>
                    </div>
                    <div className="view_all">
                        <span><a href="#">View All Products
                            <FaArrowRightLong/>
                            </a></span>
                    </div>
                </div> 
            </div>

            <div className="products">
                <div className="cards">
                    <ProductCards value={productValues}/>
                    <ProductCards value={productValues1}/>
                    <ProductCards value={productValues2}/>
                    <ProductCards value={productValues3}/>
                </div>
            </div>
        </>
    )
}