import { FaArrowRightLong } from 'react-icons/fa6'
import './Featured.css'
import Card1 from '../assets/images/Books_7.png'
import Card2 from '../assets/images/Books_6.png'
import Card3 from '../assets/images/Books_4.png'
import Card4 from '../assets/images/Books_2.png'

export function Featured(){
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

                <div className="product_card">
                        <div className="card_container">
                            <div className="cardImage">
                               <img src={Card1} alt="" />
                            </div>

                            <div className="cardTitle">
                                <h2>Full Sleeve Cover Shirt</h2>
                            </div>

                            <div className="price">
                                <span className='price'>$40.00</span>
                            </div>
                        </div>

                         <div className="card_container">
                            <div className="cardImage">
                               <img src={Card2} alt="" />
                            </div>

                            <div className="cardTitle">
                                <h2>Full Sleeve Cover Shirt</h2>
                            </div>

                            <div className="price">
                                <span className='price'>$38.00</span>
                            </div>
                        </div>

                         <div className="card_container">
                            <div className="cardImage">
                               <img src={Card3} alt="" />
                            </div>

                            <div className="cardTitle">
                                <h2>Full Sleeve Cover Shirt</h2>
                            </div>

                            <div className="price">
                                <span className='price'>$44.00</span>
                            </div>
                        </div>

                         <div className="card_container">
                            <div className="cardImage">
                               <img src={Card4} alt="" />
                            </div>

                            <div className="cardTitle">
                                <h2>Full Sleeve Cover Shirt</h2>
                            </div>

                            <div className="price">
                                <span className='price'>$33.00</span>
                            </div>
                        </div>
                </div>
            </div>
        </>
    )
}