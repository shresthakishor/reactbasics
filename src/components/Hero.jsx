import './Hero.css'
import Slide from '../assets/images/2.png'

export function Hero(){
    return(
        <>
            <div className="hero">
                <img src={Slide} alt="" />
            </div>
        </>
    )
}