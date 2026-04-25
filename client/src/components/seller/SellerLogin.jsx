import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const SellerLogin = () => {
  const { navigate, isSeller, setIsSeller, axios } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();
      const { data } = await axios.post("/api/seller/login", {
        email,
        password,
      });
      if (data.success) {
        setIsSeller(true);
        navigate("/seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  return (
    !isSeller && (
      <form
        onSubmit={onSubmitHandler}
        className="min-h-screen flex items-center justify-center bg-gray-900 text-sm text-gray-300"
      >
        <div className="flex flex-col gap-5 items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg shadow-2xl border border-gray-700 bg-gray-800">
          <p className="text-2xl font-medium m-auto text-white">
            <span className="text-primary">Seller</span> Login
          </p>

          <div className="w-full">
            <p className="text-gray-400">Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Enter your email"
              className="border border-gray-700 bg-gray-900 rounded w-full p-2 mt-1 outline-none focus:border-primary text-gray-200 placeholder-gray-500"
              required
            />
          </div>

          <div className="w-full">
            <p className="text-gray-400">Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Enter your password"
              className="border border-gray-700 bg-gray-900 rounded w-full p-2 mt-1 outline-none focus:border-primary text-gray-200 placeholder-gray-500"
              required
            />
          </div>

          <button className="bg-primary hover:bg-primary-dull transition text-white w-full py-2 rounded-md cursor-pointer">
            Login
          </button>
        </div>
      </form>
    )
  );
};

export default SellerLogin;
