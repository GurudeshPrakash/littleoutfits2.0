import React, { useContext, useState } from 'react';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');
  const { backendUrl, token, cartItems, products, delivery_fee, getCartAmount, navigate } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    orderemail: '',
    orderaddress: '',
    orderphone: '',
    totalPrice: '',
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    // Creating order items based on cart data
    let orderItems = [];
    for (const itemId in cartItems) {
      if (cartItems[itemId] > 0) {
        const itemInfo = products.find((product) => product._id === itemId);
        if (itemInfo) {
          orderItems.push({
            productId: itemInfo._id,
            quantity: cartItems[itemId],
            size: itemInfo.size, // Assuming size is part of the product data
          });
        }
      }
    }

    const orderData = {
      firstname: formData.firstname,
      lastname: formData.lastname,
      email: formData.orderemail,
      address: formData.orderaddress,
      phone: formData.orderphone,
      paymentMethod: method,
      items: orderItems,
      totalAmount: getCartAmount() + delivery_fee, // Total including delivery fee
    };

    try {
      const response = await fetch(`${backendUrl}/api/order/place`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (response.ok) {
        // Navigate to the orders page on success
        navigate('/orders');
      } else {
        alert(result.message || 'Something went wrong!');
      }
    } catch (error) {
      console.error(error);
      alert('There was an error placing your order.');
    }
  };

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
            type='text'
            name='firstname'
            placeholder='First name'
            value={formData.firstname}
            onChange={onChangeHandler}
          />
          <input
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
            type='text'
            name='lastname'
            placeholder='Last name'
            value={formData.lastname}
            onChange={onChangeHandler}
          />
        </div>
        <input
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          type='email'
          name='orderemail'
          placeholder='Email address'
          value={formData.orderemail}
          onChange={onChangeHandler}
        />
        <input
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          type='text'
          name='orderaddress'
          placeholder='Street'
          value={formData.orderaddress}
          onChange={onChangeHandler}
        />
        <input
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          type='text'
          name='orderphone'
          placeholder='Phone'
          value={formData.orderphone}
          onChange={onChangeHandler}
        />
      </div>

      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div
              onClick={() => setMethod('stripe')}
              className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt='' />
            </div>
            <div
              onClick={() => setMethod('razorpay')}
              className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt='' />
            </div>
            <div
              onClick={() => setMethod('cod')}
              className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>

          <div className='w-full text-end mt-8'>
            <button
              onClick={onSubmitHandler}
              className='bg-black text-white px-16 py-3 text-sm'
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
