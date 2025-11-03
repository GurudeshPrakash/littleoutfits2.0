

// Add product to user cart
const addToCart = async (req, res) => {
    try {
      const { userId, itemId, size } = req.body;
  
      // Find the user in the database
      const userData = await userModel.findById(userId);
      if (!userData) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
  
      // Get the user's current cart
      let cartData = userData.cartData || {};
  
      // Check if item exists in cart
      if (cartData[itemId]) {
        // Check if size exists for the item
        if (cartData[itemId][size]) {
          cartData[itemId][size] += 1; // Increase quantity for the existing size
        } else {
          cartData[itemId][size] = 1; // Add the size with a quantity of 1
        }
      } else {
        cartData[itemId] = {};
        cartData[itemId][size] = 1; // If item doesn't exist, create the item and set quantity
      }
  
      // Update the user's cart data
      userData.cartData = cartData;
      await userData.save();
  
      res.status(200).json({ success: true, message: 'Item added to cart', cartData });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Failed to add item to cart' });
    }
  };
  



// Update cart (e.g., change quantity or remove item)
const updateCart = async (req, res) => {
    try {
      const { userId, itemId, size, action } = req.body; // action can be 'increase', 'decrease', or 'remove'
  
      // Find the user in the database
      const userData = await userModel.findById(userId);
      if (!userData) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
  
      // Get the user's current cart
      let cartData = userData.cartData || {};
  
      if (!cartData[itemId] || !cartData[itemId][size]) {
        return res.status(400).json({ success: false, message: 'Item not found in cart' });
      }
  
      // Handle the action based on the provided value
      if (action === 'increase') {
        cartData[itemId][size] += 1; // Increase the quantity
      } else if (action === 'decrease') {
        if (cartData[itemId][size] > 1) {
          cartData[itemId][size] -= 1; // Decrease the quantity
        } else {
          delete cartData[itemId][size]; // Remove the size if quantity is 1
          if (Object.keys(cartData[itemId]).length === 0) {
            delete cartData[itemId]; // Remove the item if no sizes are left
          }
        }
      } else if (action === 'remove') {
        delete cartData[itemId]; // Remove the entire item from the cart
      }
  
      // Update the user's cart data
      userData.cartData = cartData;
      await userData.save();
  
      res.status(200).json({ success: true, message: 'Cart updated successfully', cartData });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Failed to update cart' });
    }
  };
  





// Get user's cart
const getUserCart = async (req, res) => {
    try {
      const { userId } = req.params;
  
      // Find the user in the database
      const userData = await userModel.findById(userId);
      if (!userData) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
  
      // Get the user's cart data
      const cartData = userData.cartData || {};
      
      res.status(200).json({ success: true, cartData });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Failed to fetch cart data' });
    }
  };
  


export{addToCart,updateCart,getUserCart}