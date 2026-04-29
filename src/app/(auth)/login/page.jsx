'use client'

import { authClient } from '@/lib/auth-client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (data) => {

        const { email, password } = await data;

        const { data: response, error } = await authClient.signIn.email({
            email,
            password,
            callbackURL: "/",
        });

        console.log("Login Response:", response, error);

        if (error) {
            alert(error.message);
        }

        if (response) {
            alert('Login Successful');
        }
    };

    return (
        <div className="py-10 flex items-center justify-center bg-[#F3F3F3] font-sans  mt-5">
            <div className="bg-white p-10 md:p-16 rounded-sm w-full max-w-2xl shadow-sm">

                <h2 className="text-3xl md:text-4xl font-bold text-center text-[#403F3F] mb-10">
                    Login to your account
                </h2>

                <div className="border-t border-[#E7E7E7] mb-10"></div>

                <form onSubmit={handleSubmit(handleLogin)}>

                    {/* Email */}
                    <div className="form-control w-full mb-6">
                        <label className="label p-0 mb-3">
                            <span className="label-text text-xl font-semibold text-[#403F3F]">Email</span>
                        </label>
                        <input
                            {...register("email", { required: "Email is required" })}
                            type="email"
                            placeholder="Enter your email address"
                            className="input w-full bg-[#F3F3F3] border-none rounded-md h-16 px-5 focus:outline-none"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>}
                    </div>

                    {/* Password */}
                    <div className="form-control w-full mb-6 relative">
                        <label className="label p-0 mb-3">
                            <span className="label-text text-xl font-semibold text-[#403F3F]">Password</span>
                        </label>

                        <input
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 6, message: "Min length is 6" }
                            })}
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="input w-full bg-[#F3F3F3] border-none rounded-md h-16 px-5 pr-12 focus:outline-none"
                        />

                        {/* Eye Icon */}
                        <button
                            type="button"
                            className="absolute right-4 top-[70%] -translate-y-1/2 text-gray-600 text-xl z-10"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>

                        {errors.password && <p className="text-red-500 text-sm mt-2">{errors.password.message}</p>}
                    </div>

                    {/* Remember + Forgot */}
                    <div className="flex justify-between items-center mb-8">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="checkbox checkbox-sm rounded-none border-[#403F3F]"
                            />
                            <span className="text-[#706F6F]">Remember me</span>
                        </label>

                        <button
                            type="button"
                            className="text-sm text-blue-500 hover:underline"
                        >
                            Forgot Password?
                        </button>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="btn btn-block bg-[#403F3F] hover:bg-[#2b2a2a] text-white border-none rounded-md h-14 text-lg normal-case"
                    >
                        Login
                    </button>

                </form>
            </div>
        </div>
    );
};

export default LoginPage;