import { useState } from "react";
import Button from "./Button";

/**
 * Reusable newsletter signup form with controlled inputs and submission state.
 */
function NewsletterForm({
    heading = "Sign up for our newsletter!",
    ctaLabel = "Sign Up Now",
    onSubscribe,
}) {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
    });
    const [status, setStatus] = useState({ type: null, message: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (status.type) {
            setStatus({ type: null, message: "" });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedEmail = formData.email.trim();
        if (!trimmedEmail || !trimmedEmail.includes("@")) {
            setStatus({
                type: "error",
                message: "Please enter a valid email address.",
            });
            return;
        }

        if (onSubscribe) {
            onSubscribe(formData);
        }

        setStatus({
            type: "success",
            message: "Thank you for subscribing to Phantom Travel!",
        });
        setFormData({ firstName: "", lastName: "", email: "" });
    };

    const inputClasses =
        "w-full rounded-md border border-[#12261C]/10 bg-white px-4 py-3 text-[14px] text-[#12261C] placeholder:text-[#12261C]/45 focus:border-[#D6AD60] focus:outline-none focus:ring-1 focus:ring-[#D6AD60] transition";

    return (
        <div className="bottom_form">
            <form onSubmit={handleSubmit} noValidate>
                <h6 className="mb-5 text-[18px] font-semibold text-[#12261C]">
                    {heading}
                </h6>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                        type="text"
                        name="firstName"
                        id="fname"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        aria-label="First Name"
                        className={inputClasses}
                    />
                    <input
                        type="text"
                        name="lastName"
                        id="lname"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        aria-label="Last Name"
                        className={inputClasses}
                    />
                    <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        aria-label="Email"
                        className={`${inputClasses} sm:col-span-2`}
                    />
                </div>

                {status.message && (
                    <p
                        className={`mt-3 text-[13px] ${
                            status.type === "error"
                                ? "text-red-600"
                                : "text-[#132620] font-medium"
                        }`}
                    >
                        {status.message}
                    </p>
                )}

                <div className="mt-5">
                    <Button type="submit" className="w-full sm:w-auto">
                        {ctaLabel}
                    </Button>
                </div>
            </form>
        </div>
    );
}

export default NewsletterForm;
