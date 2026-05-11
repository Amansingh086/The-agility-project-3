import { useState, useEffect } from "react";
import "./Fetch.css"
function Fetch() {

    const [products, setProducts] = useState([]);
    const[search,setSearch]=useState("");
    const [quantities, setQuantities] = useState({});
    const[cart,setCart]=useState([]);
    const[showCart,setShowCart]=useState(false);

    

    useEffect(()=>{                                                   
const fetchData=async()=>{
    try{
        const response=await fetch(`https://dummyjson.com/products`);
        const data=await response.json();

    
        setProducts(data.products);
    }catch(error){
        console.log(error);
    }

}
fetchData()
    },[])

    const filteredProducts=products.filter((item)=>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    const increaseQuantity = (id) => {
        setQuantities({
            ...quantities,
            [id]: (quantities[id] || 1) + 1
        });
    };

    const decreaseQuantity = (id) => {
        setQuantities({
            ...quantities,
            [id]: Math.max((quantities[id] || 1) - 1, 1)
        });
    };
    const addToCart=(item)=>{
        const productData={
            id:item.id,
            title:item.title,
            quantity:quantities[item.id] || 1,
            totalPrice:item.price*(quantities[item.id] || 1)
        };

        setCart([...cart, productData]);
    }

    return (
        <>
        
        <div className="search-bar">
            <button className="view-card-btn" onClick={()=>setShowCart(!showCart)}>
                View Cart
            </button>
            <input type="text" placeholder="search products" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            
        </div>

        {showCart && (
            <div className="cart-table-box">
                <table className="cart-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Quantity</th>
                            <th>Total Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((cartItem, index) => (
                            <tr key={index}>
                                <td>{cartItem.id}</td>
                                <td>{cartItem.title}</td>
                                <td>{cartItem.quantity}</td>
                                <td>${cartItem.totalPrice.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

        {!showCart && (
            <div className="container">
             {filteredProducts.map((item,index) => (
                <div  className="card" key={item.id}>
                    <img src={item.thumbnail}
                    alt= {item.title} className="card-image"/>
                    <h2 className="card-title">
                        {item.title}
                    </h2>
                    <p className="card-description">
                        {item.description.slice(0,60)}
                    </p>
                    <h3 className="card-price">${item.price}</h3>
                    <div className="card-actions">
                        <button className="card-btn" onClick={()=>addToCart(item)}>
                            Add to Card
                        </button>
                        <button className="qty-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
                        <span className="qty-count">{quantities[item.id] || 1}</span>
                        <button className="qty-btn" onClick={() => increaseQuantity(item.id)}>+</button>
                    </div>
                
                </div>
                
            ))} 
            </div>
        )}
        </>
    );
}

export default Fetch;
