import './Featured.css'

export function ProductCards ({value}){
    // console.log(value)
    return(
        <>
                    <div className="card">
                       <div className="cardImage">
                        <img src={value.image} alt="" />
                       </div>
                       <a href="#"><h2>{value.title}</h2></a>
                       <h3 className='price'>$ {value.price}.00</h3>
                    </div>
                

                
        </>
    )
}