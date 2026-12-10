
import { Link, useNavigate } from "react-router-dom";
const LoginImg = "/images/Login.png";
import { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/UserSlice";
import BASE_URL from "../utils/constants";

function Login() {
  const navigate = useNavigate();
  const [emailId, setemailId] = useState("");
  const [error, setError] = useState("");
  const [firstName, setfirstName] = useState("");
  const [gender, setGender] = useState("male"); // used on signup so the right default avatar is shown
  // This flag is the heart of the toggle: true = login mode, false = signup mode
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [step,setStep]=useState("form");
   const [code, setCode] = useState("");
     const [info, setInfo] = useState("");
  const [password, setpassword] = useState("");
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  console.log(user);

  // CHANGED: renamed from `Login` to `handleLogin`.
  // A function called Login inside the Login component has the same name as the component, which is confusing.
  const handleLogin = async () => {
    // NEW: clear the old error before trying again
    setError("");
    try {
      const result = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        }
      );
      dispatch(addUser(result.data));
      navigate("/feed");
    } catch (err) {
      // CHANGED: added `?.` and a fallback.
      // If the backend is off, err.response is undefined, and the old line would crash inside catch.
      setError(err.response?.data?.message);
    }
  };

  // CHANGED: renamed from `Signup` to `handleSignup` to match handleLogin
  const handleSignup = async () => {
    setError("");
    try{
      const result=await axios.post(
        BASE_URL+"/signup",
      {
        firstName,
          gender,
          emailId,
          password,
      },
      {
    withCredentials:true,
    });
     setStep("code");
      setInfo(result.data.message);
    }
    catch(err)
    {
      setError(err.response?.data?.message);
    }
  }
  
  const handleVerify=async()=>{
    setError();
    try{
const result=await axios.post(
  BASE_URL+"/verify-email",
  {
    emailId,
    code
  },
  {
    withCredentials:true,
  }
);
dispatch(addUser(result.data));
navigate("/profile");
    }
    catch(err)
    {
      setError(err.response?.data?.message);
    }
  }
  const handleResend=async()=>{
    setError();
    try{
      const result=await axios.post(
        BASE_URL+"/resend-code",
        {
          emailId
        },
        {
          withCredentials:true,
        }
      );
      setInfo(result.data.message);
    }
    catch(err)
  {
      setError(err.response?.data?.message);
  }
  }
  // NEW: flips between login and signup mode
  const toggleForm = () => {
    setIsLoginForm(!isLoginForm); // `!` means "the opposite": true becomes false, false becomes true
    setError(""); // don't carry "Invalid email or password" into the other mode
  };

 
  return (
    <>
      <section className="min-h-screen bg-[#FFF9ED] flex">
        <div className="flex-1 bg-black flex flex-col justify-center px-30">
          <div className="w-full max-w-xl ">
            {/* Way back to the hero/landing page */}
            <Link
              to="/"
              className="mb-10 inline-block font-[borel] text-2xl text-[#FFF9ED]/60 hover:text-[#FFF9ED]"
            >
              ← Back to home
            </Link>

            {/* Changed: the whole login/signup form now sits INSIDE this block, so it shows only while step is "form" */}
            {step === "form" && (
              <>
                <h1 className="font-[Sedan_SC]  text-[#FFF9ED] text-5xl">
                  {isLoginForm ? "Welcome Back" : "Join DevX"}
                </h1>

                <h2 className="font-[borel] text-3xl text-[#FFF9ED] mt-20 leading-relaxed">
                  {isLoginForm ? "Login to Your Account" : "Create Your Account"}
                </h2>

                <h2 className="font-[borel] text-2xl text-[#FFF9ED]/60 leading-relaxed">
                  {isLoginForm
                    ? "Enter your email to Login Into Your Account"
                    : "Fill in your details to Sign Up"}
                </h2>

                {!isLoginForm && (
                  <>
                    <label htmlFor="firstName" className="block text-sm font-medium text-[#FFF9ED] mt-8">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="Elon"
                      value={firstName}
                      onChange={(e) => setfirstName(e.target.value)}
                      className="mt-2 w-full h-12 rounded-xl bg-white/10 border border-white/20 px-4 text-[#FFF9ED] placeholder:text-[#FFF9ED]/40 outline-none focus:border-[#FFF9ED]/60"
                    />

                    <label htmlFor="gender" className="block text-sm font-medium text-[#FFF9ED] mt-8">
                      Gender
                    </label>
                    <select
                      id="gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="mt-2 w-full h-12 rounded-xl bg-white/10 border border-white/20 px-4 text-[#FFF9ED] outline-none focus:border-[#FFF9ED]/60"
                    >
                      <option value="male" className="text-black">Male</option>
                      <option value="female" className="text-black">Female</option>
                      <option value="others" className="text-black">Others</option>
                    </select>
                  </>
                )}

                <label htmlFor="email" className="block text-sm font-medium text-[#FFF9ED] mt-8">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={emailId}
                  onChange={(e) => setemailId(e.target.value)}
                  className="mt-2 w-full h-12 rounded-xl bg-white/10 border border-white/20 px-4 text-[#FFF9ED] placeholder:text-[#FFF9ED]/40 outline-none focus:border-[#FFF9ED]/60"
                />

                <div className="flex justify-between items-center mt-5">
                  <label htmlFor="password" className="text-sm font-medium text-[#FFF9ED]">
                    Password
                  </label>
                  {isLoginForm && (
                    <a href="#" className="text-sm text-[#FFF9ED]/70 hover:underline underline-offset-4">
                      Forgot password?
                    </a>
                  )}
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                  className="mt-2 w-full h-12 rounded-xl bg-white/10 border border-white/20 px-4 text-[#FFF9ED] outline-none focus:border-[#FFF9ED]/60"
                />

                {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}

                <button
                  type="button"
                  className="mt-8 w-full h-12 rounded-xl bg-[#FFF9ED] text-black font-[borel] text-xl cursor-pointer hover:bg-white"
                  onClick={isLoginForm ? handleLogin : handleSignup}
                >
                  {isLoginForm ? "Login" : "Sign Up"}
                </button>

                <p className="text-center text-sm text-[#FFF9ED]/60 mt-6">
                  {isLoginForm ? "Don't have an account? " : "Already have an account? "}
                  <span
                    onClick={toggleForm}
                    className="text-[#FFF9ED] underline underline-offset-4 cursor-pointer"
                  >
                    {isLoginForm ? "Sign up" : "Login"}
                  </span>
                </p>
              </>
            )}

            {/* Changed: the code box now comes AFTER the form block, and shows only while step is "code" */}
            {step === "code" && (
              <>
                <h1 className="font-[Sedan_SC] text-[#FFF9ED] text-6xl">Check your email</h1>

                <p className="mt-8 font-[borel] text-2xl text-[#FFF9ED]/70 leading-relaxed">
                  Enter the 6-digit code we sent to
                  <span className="block break-all text-3xl text-[#FFF9ED] leading-relaxed">{emailId}</span>
                </p>

                {info && (
                  <p className="mt-4 flex items-center gap-3 rounded-2xl border border-green-400/30 bg-green-400/10 px-5 py-4 text-base text-green-300">
                    <span aria-hidden="true">✓</span>
                    {info}
                  </p>
                )}

                <label htmlFor="code" className="block text-center text-sm font-medium uppercase tracking-[0.2em] text-[#FFF9ED]/70 mt-10">
                  Verification code
                </label>
                {/* One invisible input sits over six boxes, so typing, pasting and autofill work as usual */}
                <div className="relative mx-auto mt-4 w-fit">
                  <input
                    id="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                    onKeyDown={(e) => e.key === "Enter" && handleVerify()}
                    className="peer absolute inset-0 z-10 w-full h-full opacity-0 cursor-text"
                  />
                  <div aria-hidden="true" className="flex gap-3 peer-focus:[&>.active]:border-[#FFF9ED] peer-focus:[&>.active]:ring-4 peer-focus:[&>.active]:ring-[#FFF9ED]/15">
                    {Array.from({ length: 6 }, (_, i) => (
                      <div
                        key={i}
                        className={`flex h-14 w-12 items-center justify-center rounded-xl border bg-white/5 font-[Sedan_SC] text-3xl text-[#FFF9ED] transition-all ${
                          code[i] ? "border-[#FFF9ED]/50" : "border-white/20"
                        } ${i === Math.min(code.length, 5) ? "active" : ""}`}
                      >
                        {code[i]}
                      </div>
                    ))}
                  </div>
                </div>

                {error && <p role="alert" className="mt-4 text-center text-red-400 text-base">{error}</p>}

                {/* pt-4 offsets Borel's tall descender space so the word looks centred */}
                <button
                  type="button"
                  className="mt-10 w-full h-16 pt-4 rounded-2xl bg-[#FFF9ED] text-black font-[borel] text-3xl leading-none cursor-pointer transition hover:bg-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FFF9ED]/20 active:translate-y-0"
                  onClick={handleVerify}
                >
                  Verify
                </button>

                <p className="text-center text-base text-[#FFF9ED]/60 mt-8">
                  Didn't get the code?{" "}
                  <button
                    type="button"
                    onClick={handleResend}
                    className="font-semibold text-[#FFF9ED] underline underline-offset-4 cursor-pointer"
                  >
                    Resend code
                  </button>
                </p>

                <div className="my-10 border-t border-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    setStep("form");
                    setCode("");
                    setInfo("");
                    setError("");
                  }}
                  className="w-full h-14 rounded-2xl border border-white/20 text-lg text-[#FFF9ED] cursor-pointer transition-colors hover:border-[#FFF9ED]/60 hover:bg-white/10"
                >
                  ← Back
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-1 justify-center">
          {/* RIGHT: visual */}
          <img
            src={LoginImg}
            alt="Developers connecting around a laptop"
            className="w-full max-w-3xl object-contain"
          />
        </div>
      </section>
    </>
  );
}

export default Login;