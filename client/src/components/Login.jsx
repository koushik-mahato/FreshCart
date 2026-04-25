import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Login = () => {
  const { setShowUserLogin, setUser, axios, navigate } = useAppContext();
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();
      const { data } = await axios.post(`/api/user/${state}`, {
        name,
        email,
        password,
      });
      if (data.success) {
        navigate("/");
        setUser(data.user);
        setShowUserLogin(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div
      onSubmit={onSubmitHandler}
      onClick={() => setShowUserLogin(false)}
      className="fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center justify-center bg-black/50 text-gray-200"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 w-80 sm:w-[352px] p-8 py-12 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl"
      >
        <p className="text-2xl font-medium m-auto text-white">
          <span className="text-primary">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {state === "register" && (
          <div className="w-full">
            <p className="text-gray-400">Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Type here"
              className="border border-gray-700 bg-gray-900 rounded w-full p-2 mt-1 outline-none focus:border-primary text-gray-200 placeholder-gray-500"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full">
          <p className="text-gray-400">Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Type here"
            className="border border-gray-700 bg-gray-900 rounded w-full p-2 mt-1 outline-none focus:border-primary text-gray-200 placeholder-gray-500"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <p className="text-gray-400">Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Type here"
            className="border border-gray-700 bg-gray-900 rounded w-full p-2 mt-1 outline-none focus:border-primary text-gray-200 placeholder-gray-500"
            type="password"
            required
          />
        </div>

        {state === "register" ? (
          <p className="text-gray-400 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-primary cursor-pointer"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-gray-400 text-sm">
            Create an account?{" "}
            <span
              onClick={() => setState("register")}
              className="text-primary cursor-pointer"
            >
              Click here
            </span>
          </p>
        )}

        <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
