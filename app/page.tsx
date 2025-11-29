"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button, Form, Input, Label, TextField } from "@heroui/react";
import { useAuth } from "@/app/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginAsGuest } = useAuth();
  const imageRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = (e.clientX - centerX) / (rect.width / 2);
    const offsetY = (e.clientY - centerY) / (rect.height / 2);

    setTransform({
      x: offsetX * 5,
      y: offsetY * 5,
    });
  }

  function handleMouseLeave() {
    setTransform({ x: 0, y: 0 });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const result = await login(email, password);

    if (result.error) {
      setError(result.error);
    } else {
      router.push("/home");
    }

    setIsLoading(false);
  }

  function handleGuestLogin() {
    loginAsGuest();
    router.push("/home");
  }

  return (
    <div className="flex min-h-screen w-full bg-white p-4 md:p-6">
      {/* Left Section - Image Card */}
      <div
        ref={imageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative hidden w-[60%] overflow-hidden rounded-3xl md:block"
      >
        {/* Background Image with Parallax */}
        <div
          className="absolute -inset-4 scale-110 bg-[url('/img/background.jpg')] bg-cover bg-center bg-no-repeat transition-transform duration-200 ease-out"
          style={{ transform: `translate(${transform.x}px, ${transform.y}px)` }}
        />
        <div className="absolute inset-0 bg-black/30" />

        {/* Content Overlay */}
        <div className="relative z-10 flex h-full flex-col justify-between p-10">
          {/* Top Quote Label */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              Memories are timeless treasures of the heart.
            </span>
            <div className="h-px w-16 bg-white/40" />
          </div>

          {/* Bottom Headline */}
          <div className="max-w-md">
            <h2 className="font-playfair text-5xl font-light leading-tight text-white lg:text-6xl">
              Cherish Every Moment
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/70">
              Life is made of memories. Capture them,
              <br />
              preserve them, and relive them forever.
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="flex w-full flex-col bg-white md:w-[40%] md:rounded-3xl">
        {/* Form Container */}
        <div className="flex flex-1 flex-col items-center justify-center px-8 md:px-12 lg:px-16">
          {/* Heading */}
          <div className="mb-8 w-full max-w-sm text-center">
            <h1 className="font-playfair text-4xl italic text-black">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Login to your account to continue using Memory Lane
            </p>
          </div>

          {/* Login Form */}
          <Form onSubmit={handleSubmit} className="w-full max-w-sm">
            <div className="flex flex-col gap-5">
              <TextField name="email" isRequired>
                <Label className="mb-1.5 block text-sm font-medium text-black">
                  Email
                </Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-black placeholder:text-gray-400 focus:border-black focus:outline-none"
                />
              </TextField>

              <TextField name="password" type="password" isRequired>
                <Label className="mb-1.5 block text-sm font-medium text-black">
                  Password
                </Label>
                <Input
                  placeholder="Enter your password"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-black placeholder:text-gray-400 focus:border-black focus:outline-none"
                />
              </TextField>

              {error && (
                <p className="text-center text-sm text-red-500">{error}</p>
              )}

              {/* Sign In Button */}
              <Button
                type="submit"
                isDisabled={isLoading}
                className="mt-2 w-full rounded-full bg-black py-6 text-base font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>

              {/* Guest Button */}
              <Button
                type="button"
                variant="secondary"
                onPress={handleGuestLogin}
                className="w-full rounded-full border border-gray-200 bg-white py-6 text-base font-medium text-black transition-colors hover:bg-gray-50"
              >
                Continue as Guest
              </Button>
            </div>
          </Form>

          {/* Demo hint */}
          <p className="mt-6 text-xs text-gray-400">
            Demo: demo@memorylane.com / demo123456
          </p>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8 text-center">
          <p className="text-sm text-gray-500">
            Your memories, safely stored forever
          </p>
        </div>
      </div>
    </div>
  );
}
