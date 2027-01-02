import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  cart: {},
  Wishlist: {},
};

// {id : {data : {} , qunatity : 2 }, id : {data : {} , qunatity : 2 }}

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      let productdata = action.payload;
      state.cart[productdata.id]={
        data: productdata,
        quantity: 1,
      }
    },
    removeFromCart: (state, action) => {
        let id = action.payload;
        delete state.cart[id];
    },
    decreaseQuantity: (state, action) => {
      let id = action.payload;
      if(state.cart[id].quantity > 1){
        state.cart[id].quantity--;
      }else{
         delete state.cart[id];
      }

    },
    increaseQuantity: (state, action) => {
      let id = action.payload;
      state.cart[id].quantity =  state.cart[id].quantity+1;

    },
     
    addToWishList: (state, action ) => {
      let productData = action.payload;
         state.Wishlist[productData.id] = productData;
    },

    removeFromWishlist: (state, action ) => {
       let id = action.payload;
        delete state.Wishlist[id];

    }

  },
});

export const { addToCart, removeFromCart, decreaseQuantity , increaseQuantity, addToWishList, removeFromWishlist } =
  productSlice.actions;

export default productSlice.reducer;