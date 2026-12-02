import {useState} from "react";


function Products({tax}) {

    let [products,setProducts]= useState(
        {
            "Iphone 14":1000,
            "Iphone 15":1250,
            "Samsung S23 Ultra":1100
        }
    )

    let [newProductName, setNewProductName] = useState("");
    let [newProductPrice, setNewProductPrice] = useState("");

    function addProduct(){
        if(newProductName === ""){
            return;
        }
        if(newProductPrice === ""){
            return;
        }
        setProducts(prev=>({...prev,[newProductName]:parseInt(newProductPrice)}))

    }

    return (
        <>
            <button onClick={()=>setProducts({})}>Delete Products</button>

        { Object.entries(products).map(([phone,price]) =>(
            <p>{ phone }, price: $ { price } with tax: ${ calculateTax(price,tax) }</p>
            ))}

            <div>
                <input onChange={(e)=>setNewProductName(e.target.value)} type="text" placeholder="Unesite ime proizvoda"/>
                <input onChange={(e)=>setNewProductPrice(e.target.value)} type="number" placeholder="Unesite cenu proizvoda"/>
                <button onClick={addProduct}>Add new product</button>
            </div>
        </>
    )
}

function  calculateTax(price,tax){
    return ((price * tax) / 100)+ price;
}

export default Products;