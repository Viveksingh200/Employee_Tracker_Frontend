"use client";

import Image from "next/image";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const schema = yup.object({
  email: yup.string().email("Enter valid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
});

export default function LoginForm() {

  const dispatch = useDispatch();
  const router = useRouter();

  const { user, loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    await dispatch(login(data));
  };

  useEffect(() => {

    if (user) {

      if (user.role === "IT_ADMIN") {
        router.push("/admin/dashboard");
      } 
      else if (user.role === "PROJECT_MANAGER") {
        router.push("/project-manager/dashboard");
      } 
      else if (user.role === "TESTER") {
        router.push("/tester/dashboard");
      } 
      else {
        router.push("/employee/dashboard");
      }

    }

  }, [user, router]);



  return (

    <div className="min-h-screen w-screen flex flex-col md:flex-row bg-white">


      {/* LEFT IMAGE Desktop only */}
      <div className="hidden md:flex w-1/2 items-center justify-center">

        <div className="relative w-full h-screen">

          <Image
            src="/images/Sign in image.png"
            alt="Login illustration"
            fill
            priority
            className="object-contain"
          />

        </div>

      </div>



      {/* RIGHT SIDE */}
      <div className="
        w-full md:w-1/2
        flex flex-col
        items-center
        justify-center
        min-h-screen
        px-6 md:px-20
        relative
        bg-white -mt-7 md:mt-0
      ">



        {/* MOBILE LOGO */}
        <div className="md:hidden mb-8">

          <div className="relative w-40 h-35 mx-auto">

            <Image
              src="/images/97.png"
              alt="logo"
              fill
              priority
              className="object-contain"
            />

          </div>

        </div>



        {/* DESKTOP LOGO */}
        <div className="hidden md:block absolute top-0.5 right-12">

          <div className="relative w-40 h-35">

            <Image
              src="/images/97.png"
              alt="logo"
              fill
              priority
              className="object-contain"
            />

          </div>

        </div>




        {/* FORM */}
        <div className="w-full max-w-sm">


          <h2 className="text-xl -mt-10 md:text-2xl font-semibold text-black mb-8 text-center md:text-left">

            Log in to your account

          </h2>



          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">


            {/* EMAIL */}
            <div>

              <label className="block text-sm text-black mb-2">

                Email ID

              </label>

              <input
                {...register("email")}
                placeholder="username@bankname"
                className="w-full border border-gray-400 rounded px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}

            </div>



            {/* PASSWORD */}
            <div>

              <label className="block text-sm text-black mb-2">

                Password

              </label>

              <input
                type="password"
                {...register("password")}
                placeholder="password"
                className="w-full border border-gray-400 rounded px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}

            </div>



            {/* ERROR */}
            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}



            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1877b7] text-white py-2.5 rounded font-medium hover:bg-[#145f94]"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>


          </form>


        </div>


      </div>


    </div>

  );

}
