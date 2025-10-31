import React, { useState } from "react";
import burgerImage from "../assets/burger.webp";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    mobile: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //   const handleSubmit = async (e) => {
  //     e.preventDefault();
  //     try {
  //       const res = await fetch("http://localhost:5000/api/auth/signUp", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(formData),
  //         credentials: "include",
  //       });

  //       const data = await res.json();
  //       if (res.ok) {
  //         alert("Signup successful!");
  //       } else {
  //         alert(data.message || "Signup failed");
  //       }
  //     } catch (err) {
  //       alert("Server error");
  //       console.error(err);
  //     }
  //   };
  const handleSignUp = async (e) => {
    try {
      e.preventDefault();
      const { fullName, email, password, mobile, role } = formData;

      const result = await axios.post(
        `${serverUrl}/api/auth/signUp`,
        {
          fullName,
          email,
          password,
          mobile,
          role,
        },
        { withCredentials: true }
      );
      console.log(result);
      setFormData({
        fullName: "",
        email: "",
        password: "",
        mobile: "",
        role: "",
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-orange-100 to-red-100 flex items-center justify-center p-5">
      <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-xl flex flex-col md:flex-row overflow-hidden max-w-4xl w-full">
        {/* Image */}
        <div className="md:w-1/2 hidden md:flex items-center justify-center bg-yellow-50">
          <img
            src={burgerImage}
            alt="Burger"
            className="h-[450px] w-[440px] object-cover rounded-xl"
          />
        </div>

        {/* Form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Create Account
          </h2>
          {/* onSubmit={handleSubmit}  */}
          <form className="flex flex-col gap-4">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="input-style h-[43px] bg-[#EFE9E4] p-4 rounded-xs"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="input-style h-[43px] bg-[#EFE9E4] p-4 rounded-xs"
              required
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="input-style h-[43px] bg-[#EFE9E4] p-4 rounded-xs"
              required
            />
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Mobile"
              className="input-style h-[43px] bg-[#EFE9E4] p-4 rounded-xs"
              required
            />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="input-style h-[43px] bg-[#EFE9E4] px-2 rounded-xs"
              required
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="owner">Owner</option>
              <option value="deliveryBoy">Delivery Boy</option>
            </select>

            <button
              type="submit"
              className="bg-orange-500 cursor-pointer hover:bg-orange-600 text-white font-semibold py-2 rounded-md transition duration-300"
              onClick={handleSignUp}
            >
              Sign Up
            </button>
          </form>
          <button
            type="button"
            className="flex items-center justify-center w-full gap-3 py-2 mt-2 cursor-pointer border border-gray-300 rounded-md hover:border-gray-500 hover:shadow-sm transition duration-200 bg-white text-gray-800 font-medium"
          >
            <FcGoogle size={20} />
            <span>Sign up with Google</span>
          </button>

          <p className="text-center text-sm mt-4 text-gray-600">
            Already have an account?{" "}
            <span
              className="text-[#FF6900] hover:underline cursor-pointer"
              onClick={() => navigate("/signin")}
            >
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
