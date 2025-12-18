import './Collectionitem.css'
import Collection1 from '../assets/images/collection_2.png'
import Collection2 from '../assets/images/collection_3.png'
import Collection3 from '../assets/images/collection_1.png'
export function Collectionitem(){
    return(
        <>
            <div className="collection_item">
                <div className="leftCollection">
                       <img src={Collection1} alt="" />
                </div>
                <div className="rightCollection">
                        <div className="rightTop">
                            <img src={Collection2} alt="" />
                        </div>
                        <div className="rightBottom">
                            <img src={Collection3} alt="" />
                        </div>
                </div>
            </div>
        </>
    )
}