import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "LKR ";
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const delivery_fee = 10;
  const navigate = useNavigate();
  
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // Fetch product data
  useEffect(() => {
    getProductsData();
  }, []);

  // Fetch cart data from the backend
  useEffect(() => {
    if (token) {
      getUserCart();
    }
  }, [token]);

  const getUserCart = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/cart/" + token, {
        headers: { token },
      });
      if (response.data.success) {
        setCartItems(response.data.cartData);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch cart data");
    }
  };

  // Add product to the cart
  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("Select product size");
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/add",
          { itemId, size },
          { headers: { token } }
        );
      } catch (error) {
        console.error("Failed to add to cart:", error);
        toast.error("Failed to add item to cart");
      }
    }
  };

  // Update product quantity in the cart
  const updateQuantity = async (itemId, size, quantity) => {
    if (quantity <= 0) {
      toast.error("Quantity must be greater than 0");
      return;
    }

    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/update",
          { itemId, size, quantity },
          { headers: { token } }
        );
      } catch (error) {
        console.error("Failed to update cart:", error);
        toast.error("Failed to update cart");
      }
    }
  };

  // Get the total count of items in the cart
  const getCartCount = () => {
    let totalCount = 0;
    for (const item in cartItems) {
      for (const size in cartItems[item]) {
        totalCount += cartItems[item][size];
      }
    }
    return totalCount;
  };

  // Get the total amount for the items in the cart
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      let itemInfo = products.find((product) => product._id === item);
      for (const size in cartItems[item]) {
        totalAmount += itemInfo.price * cartItems[item][size];
      }
    }
    return totalAmount + delivery_fee; // Add delivery fee
  };

  // Fetch product data from the backend
  const getProductsData = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setProducts(response.data.products.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    }
  };

  // Search functionality for products
  const filteredProducts = products.filter((product) => 
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const value = {
    currency,
    delivery_fee,
    products: filteredProducts,
    navigate,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    addToCart,
    updateQuantity,
    cartItems,
    getCartCount,
    getCartAmount,
    backendUrl,
    token,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
