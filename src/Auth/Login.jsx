import { use, useState } from "react";

import { FaGoogle } from "react-icons/fa";
import { AuthContext } from "../AuthContext/AuthContext";
import { Link, useLocation, useNavigate } from "react-router";
import { useContext } from "react";
import { toast } from "react-toastify";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [error, setError] = useState("");

  const location =useLocation();
  const navigate = useNavigate();
//   console.log(location);

  const handleLogIn = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;

    // console.log(email, password);

   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must include at least one uppercase, one lowercase letter, and be at least 6 characters long."
      );
      return;
    }

    signInUser(email, password)
      .then((result) => {
        toast.success("Logged in successfully!");
        console.log(result.user);
        event.target.reset();
        setError("");
        navigate(location?.state?.from || "/");
      })
      .catch((err) => {
        setError("Invalid email or password. Please try again.");
        console.error(err.message);
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);
        toast.success("Logged in with Google!");
        navigate(location?.state?.from || "/");
      })
      .catch((error) => {
        console.error(error);
        toast.error("Google sign-in failed!");
      });
  };

  return (
    <div className="card bg-base-100  w-full mx-auto max-w-sm shrink-0 shadow-2xl border border-gray-200">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Login</h1>
        <form onSubmit={handleLogIn}>
          <fieldset className="fieldset">
   
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input rounded-full focus:border-0 focus:outline-gray-200"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              type="password"
              name="password"
               className="input rounded-full focus:border-0 focus:outline-gray-200"
              placeholder="Password"
            />
             {error && (
              <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
            )}

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn text-white mt-4 rounded-full bg-primary
            ">
              Login
            </button>
          </fieldset>
        </form>

        <button
          onClick={handleGoogleSignIn}
          className="btn bg-white rounded-full text-black border-[#e5e5e5]"
        >
          <FaGoogle />
          Login with Google
        </button>
        <p className="text-center">
          New to our website? Please <Link  className="text-blue-500 hover:text-blue-800"
            to="/auth/registration">Register now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
