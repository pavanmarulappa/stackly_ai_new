import React, { useState } from "react";
import axios from "axios";
import ellipse from "../../assets/contactus/Ellipse.png";
import ellipse1 from "../../assets/contactus/Ellipse2.png";
import AfterContactForm from "../ContactPg/ContactForm";
import Bg from "../../assets/contactus/CnBg.png";
import handShake from "../../assets/contactus/handShake.png";
import { ToastContainer } from "react-toastify";

const AfterContactForm1 = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    contact_number: "",
    message: "",
  });

  const [errors, setErrors] = useState({}); // Track field-specific errors
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return emailRegex.test(email);
  };

  const validatePhoneNumber = (phone) => {
    if (!phone || phone.trim() === "") {
      return { isValid: false, message: "Phone number is required" };
    }
    
    // Check if phone contains only digits
    if (!/^\d+$/.test(phone)) {
      return { isValid: false, message: "Phone number must contain only numbers" };
    }
    
    
    
    return { isValid: true, message: "" };
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear errors on typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle phone number input specifically
  const handlePhoneChange = (e) => {
    let value = e.target.value;
    
    const digitsOnly = value.replace(/[^0-9]/g, '');
    
    const limitedDigits = digitsOnly.slice(0, 10);
    
    e.target.value = limitedDigits;
    
    setFormData((prev) => ({
      ...prev,
      contact_number: limitedDigits,
    }));

    // Real-time validation feedback
    if (limitedDigits.length > 0) {
      const validation = validatePhoneNumber(limitedDigits);
      if (!validation.isValid) {
        setErrors((prev) => ({ ...prev, contact_number: validation.message }));
      } else {
        setErrors((prev) => ({ ...prev, contact_number: "" }));
      }
    } else {
      setErrors((prev) => ({ ...prev, contact_number: "" }));
    }

    if (limitedDigits.length === 10) {
      e.target.blur();
    }
  };

  // Handle phone paste event
  const handlePhonePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text');
    const numericOnly = pastedText.replace(/[^0-9]/g, '').slice(0, 10);
    e.target.value = numericOnly;
    setFormData((prev) => ({ 
      ...prev, 
      contact_number: numericOnly 
    }));
    
    // Validate pasted content
    if (numericOnly.length > 0) {
      const validation = validatePhoneNumber(numericOnly);
      if (!validation.isValid) {
        setErrors((prev) => ({ ...prev, contact_number: validation.message }));
      } else {
        setErrors((prev) => ({ ...prev, contact_number: "" }));
      }
    } else {
      setErrors((prev) => ({ ...prev, contact_number: "" }));
    }

    if (numericOnly.length === 10) {
      e.target.blur();
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset previous states
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    let hasErrors = false;

    // Validate email before submission
    if (!validateEmail(formData.email)) {
      setErrors((prev) => ({ ...prev, email: "Please enter a valid Gmail address." }));
      hasErrors = true;
    }

    // Validate phone number before submission
    const phoneValidation = validatePhoneNumber(formData.contact_number);
    if (!phoneValidation.isValid) {
      setErrors((prev) => ({ ...prev, contact_number: phoneValidation.message }));
      hasErrors = true;
    }

    // If there are validation errors, stop submission
    if (hasErrors) {
      setIsSubmitting(false);
      return;
    }

    try {
      await axios.post("https://www.stacklycloud.com/api/contact", {
        ...formData,
        source: "contact_us",
      });

      setIsSubmitted(true);
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        contact_number: "",
        message: "",
      });

      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="relative w-full flex justify-center items-center py-16 md:py-28 px-4 min-h-screen mt-[-70px] overflow-hidden bg-black"
      style={{
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <style>{`
        input:-webkit-autofill,
        textarea:-webkit-autofill {
          -webkit-box-shadow: 0 0 0px 1000px rgba(255, 255, 255, 0.1) inset !important;
          -webkit-text-fill-color: #fff !important;
          caret-color: #fff !important;
          transition: background-color 9999s ease-in-out 0s;
        }

        @keyframes rotateSwing {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(10deg); }
          50% { transform: rotate(-10deg); }
          75% { transform: rotate(5deg); }
        }
      `}</style>

      {/* Form section */}
      <div className="relative w-full max-w-[95vw] sm:max-w-[90vw] md:max-w-[668px] xl:max-w-[500px] 2xl:max-w-[668px] flex flex-col items-center gap-6 md:gap-[28px] text-white">
        <div className="text-center font-[Poppins] max-[639px]:mt-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-4 md:mt-8">
            <h2 className="text-xl sm:text-2xl md:text-[32px] font-semibold">
              Let's Have a Chat
            </h2>
            <img
              src={handShake}
              alt="Handshake"
              className="w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 object-contain"
              style={{
                animation: 'rotateSwing 2s ease-in-out infinite',
                display: 'inline-block',
              }}
            />
          </div>
          <p className="mt-2 max-[639px]:mt-4 text-base max-[639px]:text-sm sm:text-lg md:text-[20px] text-white/80">
            Curious how AI can style your space? <br /> Let's talk.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 max-[639px]:mt-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm mb-1">First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="John"
                required
                className="w-full p-3 rounded-[12px] border border-white/40 bg-white/10 text-white placeholder-white/50 focus:outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm mb-1">Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Paul"
                required
                className="w-full p-3 rounded-[12px] border border-white/40 bg-white/10 text-white placeholder-white/50 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@gmail.com"
                required
                className={`w-full p-3 rounded-[12px] border ${
                  errors.email ? "border-red-500" : "border-white/40"
                } bg-white/10 text-white placeholder-white/50 focus:outline-none`}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 absolute left-0">{errors.email}</p>
              )}
            </div>
            <div className="flex-1 relative">
              <label className="block text-sm mb-1">Phone Number</label>
              <input
                type="tel"
                name="contact_number"
                value={formData.contact_number}
                onChange={handlePhoneChange}
                onKeyPress={(e) => {
                  // Block all non-numeric characters
                  if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
                onInput={(e) => {
                  // Additional safety: immediately strip non-numeric characters
                  e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                }}
                onPaste={handlePhonePaste}
                placeholder="9999999999"
                required
                maxLength={10}
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="tel"
                className={`w-full p-3 rounded-[12px] border ${
                  errors.contact_number ? "border-red-500" : "border-white/40"
                } bg-white/10 text-white placeholder-white/50 focus:outline-none`}
              />
              {errors.contact_number && (
                <p className="text-red-400 text-xs mt-1 absolute left-0">{errors.contact_number}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Type something..."
              required
              className="w-full p-3 rounded-[12px] border border-white/40 bg-white/10 text-white placeholder-white/50 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3 md:py-2 rounded-full text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:opacity-90"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.1)",
              background: "rgba(138, 56, 245, 0.2)",
            }}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Success / Error messages */}
        {isSubmitted && (
          <p className="text-green-400 text-center mt-4">
            Message sent successfully!
          </p>
        )}
        {submitError && (
          <p className="text-red-400 text-center mt-4">{submitError}</p>
        )}

        <p className="text-center text-sm md:text-base font-normal mt-4 md:mt-6 px-2">
          *Questions, comments, or suggestions? Simply fill in the form and
          we'll be in touch shortly.
        </p>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AfterContactForm1;
