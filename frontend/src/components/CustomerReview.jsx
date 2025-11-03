import { useState, useEffect } from "react";
import axios from "axios";
import Title from "./Title";

const CustomerReview = () => {
  const [reviews, setReviews] = useState([]);
  const [input, setInput] = useState("");

  // Fetch reviews from backend
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/reviews");
        setReviews(response.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  // Submit a new review (hardcoded rating of 5)
  const handleSubmit = async () => {
    if (input.trim()) {
      try {
        const response = await axios.post("http://localhost:5000/api/reviews/add", {
          comment: input
        });

        setReviews([response.data.review, ...reviews]); // Add new review to the list
        setInput("");
      } catch (error) {
        console.error("Error adding review:", error);
      }
    }
  };

  // Delete a review
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/reviews/${id}`);
      setReviews(reviews.filter(review => review._id !== id)); // Remove from state
    } catch (error) {
      console.error("Error deleting review:", error);
    }
  };

  return (
    <div className="my-10 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[12vw]">
      <div className="text-3xl">
        <Title text1={"OUR HAPPY CUSTOMERS"} />
        <div className="flex flex-wrap justify-center gap-4 p-4 bg-gray-200">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review._id} className="flex-1 p-4 bg-white border rounded-lg shadow-md max-w-sm">
                <img 
                  src="https://via.placeholder.com/50" 
                  alt="Reviewer" 
                  className="w-12 h-12 mx-auto rounded-full" 
                />
                <p className="mt-2 text-center">"{review.comment}"</p>
                <p className="font-semibold text-center">Anonymous</p>
                <p className="text-lg text-center text-yellow-500">⭐⭐⭐⭐⭐</p>
                <button 
                  onClick={() => handleDelete(review._id)} 
                  className="mt-2 px-4 py-2 text-white bg-red-500 rounded-lg w-full"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p className="text-center w-full">No reviews yet.</p>
          )}
        </div>

        <div className="p-4 mt-6 bg-gray-100 rounded-lg">
          <textarea
            className="w-full p-2 border rounded-lg"
            rows="3"
            placeholder="Write your review here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></textarea>
          <button 
            onClick={handleSubmit} 
            className="mt-2 px-4 py-2 text-white bg-blue-500 rounded-lg w-full"
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerReview;
