import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { categoryImages } from "../CategoryImages";
import "./SignIn.css";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  const [isClosingForgot, setIsClosingForgot] = useState(false);

  const categoriesArray = Object.entries(categoryImages);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % categoriesArray.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [categoriesArray.length]);

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    let hasError = false;

    if (!email) {
      setEmailError("❗ველი ცარიელია");
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError("❗არასწორი Email ან ტელ. ნომერი");
      hasError = true;
    }

    if (!password) {
      setPasswordError("❗პაროლი ცარიელია");
      hasError = true;
    }

    if (hasError) return;

    try {
      const response = await fetch("https://your-backend.com/api/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.error === "Email not found") {
        setEmailError("Wrong email!");
      } else if (data.error === "Incorrect password") {
        setPasswordError("Wrong password!");
      } else {
        console.log("Login successful!");
      }
    } catch (error) {
      console.error("Error logging in:", error);
    }
  };

  const handleForgotClose = () => {
    setIsClosingForgot(true);
    setTimeout(() => {
      setShowForgotPassword(false);
      setIsClosingForgot(false);
      setForgotEmail("");
      setForgotMessage("");
    }, 300);
  };

  return (
    <div className="signin-carousel-container">
      <div className="signin-container">
        <form onSubmit={handleSubmit} className="signin-form">
          <div className="signin-input-group">
            <input
              type="email"
              placeholder="ელფოსტა* | ტელ. ნომერი*"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailError("")}
              className={emailError ? "input-error" : ""}
            />
            <div className="errordiv-signin">
              {emailError && <p className="error-message">{emailError}</p>}
            </div>
          </div>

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

          <div className="forgot-container">
            <button
              type="button"
              className="forgot-password-button"
              onClick={() => setShowForgotPassword(true)}
            >
              პაროლის აღდგენა
            </button>
          </div>

          {showForgotPassword && (
            <div className="forgot-overlay">
              <div className={`forgot-box ${isClosingForgot ? "slide-up" : "slide-down"}`}>
                <h3>პაროლის აღდგენა</h3>
                <input
                  type="email"
                  placeholder="შეიყვანეთ ელფოსტა"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />
                <button
                  onClick={() => {
                    if (!forgotEmail) {
                      setForgotMessage("შეიყვანეთ ელფოსტა");
                      return;
                    }
                    setForgotMessage("თუ ელფოსტა სწორია, აღდგენის ბმული გაიგზავნება");
                  }}
                >
                  გაგზავნა
                </button>
                <p className="forgot-message">{forgotMessage}</p>
                <span className="close-forgot" onClick={handleForgotClose}>&times;</span>
              </div>
            </div>
          )}

          <button type="submit" className="signin-button">შესვლა</button>

          <div className="social-signin">
            <button type="button" className="google-button">
              <img src="/images/google-svg.svg" alt="Google" />
              Google
            </button>
            <button type="button" className="facebook-button">
              <img src="/images/facebook-svg.svg" alt="Facebook" />
              Facebook
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Clean structure: Outer layout + Inner background */}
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

export default SignIn;
