import { CiHeart, CiShoppingCart, CiUser } from "react-icons/ci"
import { LiaSearchSolid } from "react-icons/lia"


function Header()
{
    return(
            <>
              <div className="top-header">
                    <div className="phone">
                        Let's talk! <strong>+57 444 11 00 35</strong>
                    </div>
                    <div className="shipping">
                        Free shipping on a purchase value of $200
                    </div>
                    <div className="icons">
                       <CiUser className="icon"/>
                       <CiShoppingCart className="icon"/>
                       <CiHeart className="icon"/>
                       <LiaSearchSolid className="icon"/>
                    </div>
              </div>
            </>
    )
}
export default Header