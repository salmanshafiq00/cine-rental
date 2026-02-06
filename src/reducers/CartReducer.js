const initialState = {
  cartItems: [],
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      return {
        cartItems: [...state.cartItems, action.payload]
      };
    }
    case "REMOVE_FROM_CART":
      return {
        cartItems: state.cartItems.filter((x) => x.id !== action.payload),
      };
    default:
      return state;
  }
};
export {
  cartReducer, initialState
};

