import './Collection.css'
import Collection1 from '../assets/images/collection_2.png'
import Collection2 from '../assets/images/collection_3.png'
import Collection3 from '../assets/images/collection_1.png'

export function Collection(){
    return(
        <>
            <div className="collection">
                <div className="productCollections">
                    <div className="leftCollection">
                    <img src={Collection1} alt="" />
                    </div>

                    <div className="rightCollection">
                        <div className="collectionrightTop">
                           <img src={Collection2} alt="" />
                        </div>
                        <div className="bottom2">
                            <img src={Collection3} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
 
}