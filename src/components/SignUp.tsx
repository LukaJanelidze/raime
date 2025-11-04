import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { categoryImages } from "../CategoryImages";
import "./SignUp.css";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [repeatPasswordError, setRepeatPasswordError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const categoriesArray = Object.entries(categoryImages);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % categoriesArray.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [categoriesArray.length]);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validatePhone = (value: string) =>
    /^[0-9]{9,}$/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setUsernameError("");
    setEmailError("");
    setPhoneError("");
    setPasswordError("");
    setRepeatPasswordError("");

    let hasError = false;

    if (!username) {
      setUsernameError("❗მომხმარებლის სახელი ცარიელია");
      hasError = true;
    }

    if (!email) {
      setEmailError("❗ელფოსტა სავალდებულოა");
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError("❗არასწორი ელფოსტა");
      hasError = true;
    }

    if (!phone) {
      setPhoneError("❗ტელეფონის ნომერი სავალდებულოა");
      hasError = true;
    } else if (!validatePhone(phone)) {
      setPhoneError("❗არასწორი ტელეფონის ნომერი");
      hasError = true;
    }

    if (!password) {
      setPasswordError("❗პაროლი ცარიელია");
      hasError = true;
    }

    if (!repeatPassword) {
      setRepeatPasswordError("❗გაიმეორეთ პაროლი");
      hasError = true;
    } else if (repeatPassword !== password) {
      setRepeatPasswordError("❗პაროლები არ ემთხვევა");
      hasError = true;
    }

    if (hasError) return;

    try {
      const response = await fetch("https://your-backend.com/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, phone, password }),
      });

      const data = await response.json();

      if (data.error === "Email exists") {
        setEmailError("Email უკვე არსებობს");
      } else {
        console.log("Registration successful!");
      }
    } catch (error) {
      console.error("Error signing up:", error);
    }
  };

  return (
    <div className="signin-carousel-container">
      <div className="signin-container">
        <form onSubmit={handleSubmit} className="signin-form">
          {/* Username */}
          <div className="signin-input-group">
            <input
              type="text"
              placeholder="მომხმარებლის სახელი*"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={() => setUsernameError("")}
              className={usernameError ? "input-error" : ""}
            />
            <div className="errordiv-signin">
              {usernameError && <p className="error-message">{usernameError}</p>}
            </div>
          </div>

          {/* Phone */}
          <div className="signin-input-group">
            <input
              type="text"
              placeholder="ტელეფონის ნომერი*"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onFocus={() => setPhoneError("")}
              className={phoneError ? "input-error" : ""}
            />
            <div className="errordiv-signin">
              {phoneError && <p className="error-message">{phoneError}</p>}
            </div>
          </div>

          {/* Email */}
          <div className="signin-input-group">
            <input
              type="text"
              placeholder="ელფოსტა*"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailError("")}
              className={emailError ? "input-error" : ""}
            />
            <div className="errordiv-signin">
              {emailError && <p className="error-message">{emailError}</p>}
            </div>
          </div>

          {/* Password */}
          <div className="signin-input-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="პაროლი*"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordError("")}
              className={passwordError ? "input-error" : ""}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            <div className="errordiv-signin">
              {passwordError && <p className="error-message">{passwordError}</p>}
            </div>
          </div>

          {/* Repeat Password */}
          <div className="signin-input-group password-group">
            <input
              type={showRepeatPassword ? "text" : "password"}
              placeholder="გაიმეორეთ პაროლი*"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              onFocus={() => setRepeatPasswordError("")}
              className={repeatPasswordError ? "input-error" : ""}
            />
            <span
              className="toggle-password"
              onClick={() => setShowRepeatPassword((prev) => !prev)}
            >
              {showRepeatPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            <div className="errordiv-signin">
              {repeatPasswordError && (
                <p className="error-message">{repeatPasswordError}</p>
              )}
            </div>
          </div>

          <button type="submit" className="signin-button">რეგისტრაცია</button>
        </form>
      </div>

      <div className="signinsignup-carousel">
        <div
          className="carousel-background"
          style={{
            backgroundImage: `url(${categoriesArray[carouselIndex][1]})`,
          }}
        >
          <div className="carousel-overlay">
            <p className="carousel-title-centered">
              {categoriesArray[carouselIndex][0]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
