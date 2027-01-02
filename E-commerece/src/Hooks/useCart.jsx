import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../Store/ProductSlice';


const useCart = (productData) => {
     
const cartData = useSelector((store) => store.product.cart);
const dispatch = useDispatch();
const isProductData = cartData[productData?.id] ? true : false;


function handleCart(){
    if(isProductData){
        dispatch(removeFromCart(productData?.id));
    }else{
        dispatch(addToCart(productData));
    }
}

function incQuantity(){
    dispatch(increaseQuantity(productData?.id))
}
function decQuantity(){
    dispatch(decreaseQuantity(productData?.id));
}

 return { isProductData , handleCart , incQuantity, decQuantity}



}

export default useCart
