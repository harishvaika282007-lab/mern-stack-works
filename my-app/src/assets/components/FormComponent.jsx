import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import "./FormComponent.css";

// 1. Zod Validation Schema
const studentSchema = z.object({
  name: z.string().min(3, "Name must contain at least 3 characters"),

  email: z.string().email("Enter a valid email address"),

  age: z.coerce
    .number({ error: "Age must be a number" })
    .min(1, "Age must be greater than 0")
    .max(120, "Enter a valid age"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),
});

// 2. Main Form Component
function FormComponent() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  // 3. Submit Function
  const onSubmit = (data) => {
    console.log("Student Registration:", data);

    alert("Student Registration Successful!");

    reset();
  };

  // 4. UI
  return (
    <div className="form-container">
      <div className="form-card">

        <h1>Student Registration</h1>

        <p className="subtitle">
          Create your student account
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              {...register("name")}
            />

            {errors.name && (
              <span className="error">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
            />

            {errors.email && (
              <span className="error">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Age */}
          <div className="form-group">
            <label>Age</label>

            <input
              type="number"
              placeholder="Enter your age"
              {...register("age")}
            />

            {errors.age && (
              <span className="error">
                {errors.age.message}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
            />

            {errors.password && (
              <span className="error">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit">
            Register Now
          </button>

        </form>

        <p className="footer-text">
          Student Registration Portal
        </p>

      </div>
    </div>
  );
}

export default FormComponent;