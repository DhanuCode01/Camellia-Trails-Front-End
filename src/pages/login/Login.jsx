
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiLogIn
} from 'react-icons/fi'

export default function Login() {

  // Store form values
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Password visibility
  const [showPassword, setShowPassword] = useState(false)

  // Remember me
  const [rememberMe, setRememberMe] = useState(false)

  // Form message
  const [message, setMessage] = useState('')

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()  /*  React displays the new message without a full page reload. */

    setMessage('Login interface is ready. Backend authentication will be connected next.')
  }

  return (

    <div className="min-h-screen bg-[#F5F6F2] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE - BRANDING */}

        <div className="relative hidden md:flex flex-col justify-between min-h-[650px] p-10 lg:p-14 bg-[#173D32] text-white overflow-hidden">

          {/* Background decoration */}
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#D6B66C]/10 blur-2xl" />

          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#D6B66C]/10 blur-2xl" />

          {/* Logo */}
          <div className="relative z-10">

            <Link to="/">
              <img
                src="/logo.png"
                alt="Camellia Trails Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>

          </div>

          {/* Welcome Content  */}
          <div className="relative z-10 space-y-6">

            <p className="text-sm font-semibold tracking-[0.3em] text-[#D6B66C] uppercase">{/* tracking-[0.3em]- Space between Letters */}
              Discover Sri Lanka
            </p>

            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">{/* leading-tight-- reduces line spacing. */}
              Your Journey,
              <br />
              Our Passion.
            </h1>

            <p className="max-w-md text-gray-200 leading-7">
              Welcome to Camellia Trails. Explore beautiful destinations,
              experience local culture and create unforgettable memories
              across Sri Lanka.
            </p>

            <div className="h-1 w-20 rounded-full bg-[#D6B66C]" />

          </div>

          {/* Footer */}
          <div className="relative z-10">

            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} Camellia Trails Pvt Ltd.
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Explore • Experience • Enjoy
            </p>

          </div>

        </div>


        {/* RIGHT SIDE - LOGIN FORM */}

        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">

          {/* Back to home */}
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#B99548]"
          >
            <FiArrowLeft />
            Back to Home
          </Link>


          {/* Mobile Logo */}
          <div className="mb-8 flex justify-center md:hidden">

            <Link to="/">
              <img
                src="/logo.png"
                alt="Camellia Trails Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>

          </div>


          {/* Heading */}
          <div className="mb-8">

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#B99548]">
              CAMELLIA TRAILS
            </p>

            <h2 className="text-3xl font-bold text-[#173D32]">
              Welcome Back!
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Please enter your account details to sign in.
            </p>

          </div>


          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>

              <label
                htmlFor="email"/* This connects the label to an input whose id is "email". */
                className="mb-2 block text-sm font-semibold text-gray-700"
              >   {/* block--It changes the label into a block-level element.(This means the input normally starts on the next line.) */}
                Email Address
              </label>

              <div className="relative">

                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B99548] focus:bg-white focus:ring-2 focus:ring-[#B99548]/20"
                />

              </div>

            </div>


            {/* Password */}
            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <div className="relative">

                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}/* password show/hide functionality */
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#B99548] focus:bg-white focus:ring-2 focus:ring-[#B99548]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#173D32]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>

              </div>

            </div>


            {/* Remember Me */}
            <div className="flex items-center justify-between gap-3">

              <label className="flex items-center gap-2 text-sm text-gray-600">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-[#173D32]"
                />

                Remember me

              </label>

              <span className="text-xs text-gray-400">
                Forgot password?
              </span>

            </div>


            {/* Message */} {/* add toast */}
            {message && (
              <p
                role="status"
                className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800"
              >
                {message}
              </p>
            )}


            {/* Login Button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173D32] px-5 py-4 font-semibold text-white shadow-lg transition duration-300 hover:bg-[#245542] hover:-translate-y-0.5"
            >

              <FiLogIn className="text-lg" />

              Sign In

            </button>

          </form>


          {/* Bottom Text */}
          <div className="mt-10 border-t border-gray-100 pt-6 text-center">

            <p className="text-xs text-gray-400">
              Your Journey, Our Passion.
            </p>

            <p className="mt-2 text-xs text-gray-400">
              © {new Date().getFullYear()} Camellia Trails Pvt Ltd.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}
