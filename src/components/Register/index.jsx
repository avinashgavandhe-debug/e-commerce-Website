import React from "react";
import { Formik, Form, Field, ErrorMessage, useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { toast } from "react-toastify";

const RegisterSchema = Yup.object().shape({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(8).required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm your password"),
});

export default function Register() {
  const {register} = useAuth();
  const navigate = useNavigate();

  // const formik = useFormik({
  //   initialValues: {
  //     name: "",
  //     email: "",
  //     password: "",
  //     confirmPassword: "",
  //   },
  // });

  const handleSignIn = () => {
    navigate("/login");
  };
  return (
    <div className="min-h-screen w-full flex">
      {/* LEFT IMAGE */}
      <div className="hidden md:block w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="fashion"
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

        {/* Branding Text */}
        <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-5xl font-light tracking-wide">Elevate Style.</h1>
          <p className="text-gray-200 mt-2 tracking-wider text-sm">
            Join the premium community.
          </p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex justify-center items-center px-8 py-16 bg-[#fafafa]">
        <div className="w-full max-w-md p-10 rounded-3xl bg-white shadow-xl border border-gray-100">
          <h2 className="text-3xl font-semibold text-gray-900 mb-2 tracking-wide">
            Create an Account
          </h2>

          <p className="text-gray-500 mb-8 text-sm tracking-wide">
            Become a member and enjoy exclusive clothing drops.
          </p>

          <Formik
            initialValues={{
              fullName: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={RegisterSchema}
            onSubmit={(values, { resetForm }) => {
              register(values);
              toast.success("User Register successfully..")
              navigate("/")
              console.log("Form Values:", values);

              resetForm();
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                {/* FULL NAME */}
                <div>
                  <label className="text-sm text-gray-600">Full Name</label>
                  <Field
                    type="text"
                    name="fullName"
                    placeholder="Alex Morgan"
                    className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black/80 outline-none bg-gray-50"
                  />
                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="text-sm text-gray-600">Email Address</label>
                  <Field
                    type="email"
                    name="email"
                    placeholder="alex@example.com"
                    className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black/80 outline-none bg-gray-50"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="text-sm text-gray-600">Password</label>
                  <Field
                    type="password"
                    name="password"
                    placeholder="Min. 8 characters"
                    className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black/80 outline-none bg-gray-50"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className="text-sm text-gray-600">
                    Confirm Password
                  </label>
                  <Field
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter password"
                    className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black/80 outline-none bg-gray-50"
                  />
                  <ErrorMessage
                    name="confirmPassword"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-xl font-medium tracking-wide transition"
                >
                  {isSubmitting ? "Registering..." : "Create Account"}
                </button>
              </Form>
            )}
          </Formik>

          <p className="text-gray-500 text-center text-sm mt-8">
            Already a member?{" "}
            <span
              className="text-black font-medium cursor-pointer hover:opacity-70"
              onClick={handleSignIn}
            >
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
