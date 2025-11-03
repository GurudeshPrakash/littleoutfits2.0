import { useEffect, useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const navigate=useNavigate();
  const handleClick=()=>{
    navigate("/");
  }

  const handlemultipleaction=()=>{
    handleClick();
    handleDelete();
  }

  useEffect(() => {
    // Fetch user data from backend
    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/users/latest");
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };
    fetchUser();
  }, []);

  // Handle delete user
  const handleDelete = async () => {
    if (!user) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${user._id}`);
      alert("User deleted successfully!");
      setUser(null); // Clear user data after deletion
    } catch (error) {
      console.error("Error deleting user", error);
      alert("Failed to delete user.");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl p-20 mx-auto bg-gray-100 rounded-lg shadow-lg">
      <div className="flex flex-col items-center p-5 text-white bg-green-500 rounded-t-lg sm:flex-row">
        <div className="w-32 h-32 mb-4 mr-6 overflow-hidden rounded-full sm:mb-0 sm:mt-4">
          <img src={assets.hero_img} alt="Profile" className="object-cover w-full h-full" />
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-semibold">{user.name}'s Profile</h2>
          <p>{user.email}</p>
        </div>
      </div>

      <div className="p-6 bg-white rounded-b-lg">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-semibold">Full Name</label>
            <input type="text" value={user.name} className="w-full p-2 border rounded-lg" readOnly />
          </div>
          <div>
            <label className="block font-semibold">User Email</label>
            <input type="text" value={user.email} className="w-full p-2 border rounded-lg" readOnly />
          </div>
          <div>
            <label className="block font-semibold">Address</label>
            <input type="text" value={user.address} className="w-full p-2 border rounded-lg" readOnly />
          </div>
          <div>
            <label className="block font-semibold">Contact No</label>
            <input type="text" value={user.phone} className="w-full p-2 border rounded-lg" readOnly />
          </div>
        </div>

        <div className="flex justify-between mt-4">
          <button className="px-4 py-2 text-white bg-red-500 rounded-lg" onClick={handlemultipleaction}>
            Delete Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
