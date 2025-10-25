import React, { useState, useContext } from "react";
import { TrainingContext } from "../components/TrainingContext";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";

const BookTraining = () => {
  const { addRequest } = useContext(TrainingContext);
  const navigate = useNavigate();

  const API_BASE_URL = "http://62.72.59.3:5056";

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    venue: "",
    no_of_participants: "",
    chapter: "",
    requested_date: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Special handling for field names in formData if they differ from input name attributes
    if (name === "participants") {
      setFormData((prev) => ({ ...prev, no_of_participants: value }));
    } else if (name === "date") {
      setFormData((prev) => ({ ...prev, requested_date: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const isFormValid = Object.values(formData).every(
    (field) => field.trim() !== ""
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid) {
      toast.error("Please fill in all fields.", { position: "top-right" });
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/create-session`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        let result;
        try {
          result = await response.json();
        } catch {
          // If response is not JSON, handle it gracefully
          result = {};
        }

        try {
          // Assuming addRequest is meant to add the new session data
          addRequest(result);
        } catch (err) {
          console.error("addRequest failed:", err);
        }

        toast.success("Request Submitted Successfully!", {
          position: "top-right",
          autoClose: 3000,
        });

        // Navigate after a short delay to show toast
        setTimeout(() => navigate(`/request-status/${result.id}`), 1500);
      } else {
        toast.error("Failed to submit request. Try again.", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      toast.error("Error submitting request. Please try again later.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-50 text-gray-800 font-sans">
      <style>{`::-webkit-scrollbar { display: none; }`}</style>
      <Header />
      <main className="flex flex-col items-center justify-center px-4 py-8 min-h-screen">
        <div className="w-full max-w-xl mx-auto">
          {/* Page Title */}
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-8 text-center"
            style={{ color: "#2CB1BC" }} 
          >
            Book a Training Session
          </motion.h1>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 mb-8 w-full justify-center"
          >
            <SolidButton onClick={() => navigate("/book-training")}>
              New Training
            </SolidButton>
            <SolidButton onClick={() => navigate("/request-status")}>
              View Previous Requests
            </SolidButton>
          </motion.div>
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-md grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8 w-full">
            <FloatingInput label="Name" name="name" value={formData.name} onChange={handleChange} />
            <FloatingInput label="Mobile Number" name="number" value={formData.number} onChange={handleChange} />
            <FloatingInput label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
            <FloatingInput label="Venue" name="venue" value={formData.venue} onChange={handleChange} />
            <FloatingInput label="No. of Participants" name="participants" type="number" value={formData.no_of_participants} onChange={handleChange} />
            <FloatingInput label="Chapter" name="chapter" value={formData.chapter} onChange={handleChange} />
            <FloatingInput name="date" type="date" value={formData.requested_date} onChange={handleChange} />
            <FloatingInput name="time" type="time" value={formData.time} onChange={handleChange} />
            <motion.div className="md:col-span-2 flex justify-center mt-4" whileHover={{ scale: isFormValid ? 1.03 : 1 }}>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full sm:w-2/3 font-bold py-3 rounded-xl text-lg tracking-wide transition-all duration-300
                  ${isFormValid
                    ? "bg-[#2CB1BC] text-white shadow-lg hover:bg-[#259AA6] focus:ring-4 focus:ring-[#2CB1BC]/30"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}> Submit Request
              </button>
            </motion.div>
          </motion.form>
        </div>
      </main>
      <ToastContainer />
    </div>
  );
};
const SolidButton = ({ children, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    className="w-full sm:w-auto px-6 py-3 rounded-xl text-lg font-semibold text-white bg-[#2CB1BC] shadow-md hover:bg-[#259AA6] transition-colors"
  >
    {children}
  </motion.button>
);
const FloatingInput = ({ label, name, value, onChange, type = "text" }) => {
  const isFilled = value && value.length > 0;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="relative">
      <input
        type={type}
        name={name === "participants" ? "no_of_participants" : name === "date" ? "requested_date" : name}
        id={name}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full border border-neutral-300 rounded-xl px-5 py-3.5 bg-white text-gray-800 placeholder-transparent
          focus:ring-0 focus:border-[#2CB1BC] focus:outline-none transition-all duration-300 shadow-sm"
        required />
      <label
        htmlFor={name}
        className={`absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 text-base
          transition-all duration-300 pointer-events-none
          peer-placeholder-shown:translate-y-0
          peer-placeholder-shown:text-base
          peer-focus:top-2
          peer-focus:text-xs
          peer-focus:text-[#2CB1BC]
          ${isFilled ? 'top-2 text-xs text-[#2CB1BC]' : ''}`}>
        {label}
      </label>
    </motion.div>
  );
};
export default BookTraining;