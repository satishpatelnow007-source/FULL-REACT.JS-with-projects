 import React from 'react'
import { addToWishList,removeFromWishlist } from '../Store/ProductSlice'
import { useDispatch,useSelector } from 'react-redux'

const useWishlist = (productData) => {
    

    const wishlistData = useSelector((store) => store.product.Wishlist);
    const dispatch = useDispatch();
    const isProductInWishlist = wishlistData[productData?.id] ? true : false;
          
    function handleWishlist(){
        if(isProductInWishlist){
            dispatch(removeFromWishlist(productData?.id));
        }else{
            dispatch(addToWishList(productData));
        }
    }


  return  {isProductInWishlist , handleWishlist }
}

export default useWishlist;
