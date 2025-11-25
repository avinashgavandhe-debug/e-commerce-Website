import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from "react";

export const CartContext = createContext(null);

const CART_ACTIONS = {
  ADD_TO_CART: "ADD_TO_CART",
  REMOVE_FROM_CART: "REMOVE_FROM_CART",
  UPDATE_QUANTITY: "UPDATE_QUANTITY",
  INCREASE_QUANTITY: "INCREASE_QUANTITY",
  DECREASE_QUANTITY: "DECREASE_QUANTITY",
  CLEAR_CART: "CLEAR_CART",
  SET_CART: "SET_CART",
  ADD_TO_WISHLIST: "ADD_TO_WISHLIST",
  REMOVE_FROM_WISHLIST: "REMOVE_FROM_WISHLIST",
  TOGGLE_WISHLIST: "TOGGLE_WISHLIST",
  SET_WISHLIST: "SET_WISHLIST",
};

function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.SET_CART:
      return {
        ...state,
        cartItems: action.payload,
      };

    case CART_ACTIONS.ADD_TO_CART: {
      const { product, quantity } = action.payload;
      const existingItem = state.cartItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === product.id
              ? {
                  ...item,
                  quantity: Math.min(item.quantity, product.stock || 99),
                }
              : item
          ),
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { ...product, quantity }],
      };
    }

    case CART_ACTIONS.REMOVE_FROM_CART:
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload),
      };

    case CART_ACTIONS.INCREASE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems.map((item) => {
          if (item.id === action.payload) {
            const maxQuantity = item.stock || 99;
            return {
              ...item,
              quantity: Math.min(item.quantity + 1, maxQuantity),
            };
          }
          return item;
        }),
      };

    case CART_ACTIONS.DECREASE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems.map((item) => {
          if (item.id === action.payload) {
            const maxQuantity = item.stock || 99;
            return {
              ...item,
              quantity: Math.min(item.quantity - 1, maxQuantity),
            };
          }
          return item;
        }),
      };
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, {
    cartItems: [],
    wishlist: [],
  });

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      const savedWishlist = localStorage.getItem("wishlist");

      if (savedCart) {
        dispatch({
          type: CART_ACTIONS.SET_CART,
          payload: JSON.parse(savedCart),
        });
      }
      if (savedWishlist) {
        dispatch({
          type: CART_ACTIONS.SET_WISHLIST,
          payload: JSON.parse(savedWishlist),
        });
      }
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(state.cartItems));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [state.cartItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({
      type: CART_ACTIONS.ADD_TO_CART,
      payload: { product, quantity },
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    dispatch({
      type: CART_ACTIONS.REMOVE_FROM_CART,
      payload: productId,
    });
  }, []);

  const increaseQuantity = useCallback((productId) => {
    dispatch({
      type: CART_ACTIONS.INCREASE_QUANTITY,
      payload: productId,
    });
  }, []);

  const decreaseQuantity = useCallback((productId) => {
    dispatch({
      type: CART_ACTIONS.DECREASE_QUANTITY,
      payload: productId,
    });
  }, []);

  const isInCart = useCallback(
    (productId) => {
      return state.cartItems.some((item) => item.id === productId);
    },
    [state.cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems: state.cartItems,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      isInCart
    }),
    [
      state.cartItems,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      isInCart
    ]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
