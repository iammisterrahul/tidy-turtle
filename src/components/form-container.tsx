"use client";

import { Button } from "./ui/button";
import Image from "next/image";
import { toast, ToastContainer } from "react-toastify";
import emailjs from "@emailjs/browser";
import React from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useRef, useState } from "react";

const FormContainer = () => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onCaptchaChange = (token: string | null) => {
    setCaptchaVerified(!!token);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget; // ✅ THIS is the real HTML form
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      squareFootage: formData.get("squareFootage"),
      service: formData.get("service"),
      submitted_at_local: formData.get("submitted_at_local"),
      timezone: formData.get("timezone"),
    };

    // ✅ ALL YOUR VALIDATION (UNCHANGED)
    if (!data.name || !data.email || !data.phone || !data.squareFootage) {
      toast("Please fill in all fields", { type: "info" });
      return;
    }

    if (typeof data.name === "string") {
      if (data.name.length < 3 || data.name.length > 40) {
        toast("Name must be between 3 and 40 characters", { type: "error" });
        return;
      }
      if (/\d/.test(data.name)) {
        toast("Name cannot contain numbers", { type: "error" });
        return;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(data.email))) {
      toast("Please enter a valid email address", { type: "error" });
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(String(data.phone).replace(/\D/g, ""))) {
      toast("Please enter a valid phone number", { type: "error" });
      return;
    }

    if (!/^\d+(\.\d+)?$/.test(String(data.squareFootage))) {
      toast("Square footage must be a valid number", { type: "error" });
      return;
    }

    if (!captchaVerified) {
      toast("Please verify that you are not a robot", { type: "error" });
      return;
    }

    // ✅ ✅ EMAILJS SEND (CORRECTED)
    try {
      setIsSubmitting(true);
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form, // ✅ PASS THE REAL FORM DIRECTLY
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      toast("Request sent successfully!", { type: "success" });
      form.reset();
      recaptchaRef.current?.reset();
      setCaptchaVerified(false);
      setIsSubmitting(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (_error) {
      setIsSubmitting(false);
      toast("Failed to send request", { type: "error" });
    }
  };

  return (
    <div
      id="form"
      className="bg-background h-fit md:rounded-[30px] py-10 md:pb-0 xl:h-[650px] px-3 w-full xl:px-10 xl:py-10"
    >
      <p className="font-objectivity text-xs pt-2">GET YOUR FREE ESTIMATE</p>
      <h3 className="text-4xl pt-4">Get a Quote</h3>
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="grid grid-cols-1 xl:grid-cols-2 gap-2 font-objectivity my-5"
      >
        <div className="flex flex-col gap-1 xl:gap-0">
          <label htmlFor="name">Your name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="John Doe"
            className="rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2"
          />
        </div>
        <div className="flex flex-col gap-1 xl:gap-0">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="johndoe@example.com"
            className="rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2"
          />
        </div>
        <div className="flex flex-col gap-1 xl:gap-0">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="8606201067"
            className="rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2"
          />
        </div>
        <div className="flex flex-col gap-1 xl:gap-0">
          <label htmlFor="squareFootage">Total square footage</label>
          <input
            type="number"
            id="squareFootage"
            name="squareFootage"
            placeholder="1500"
            className="rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2"
          />
        </div>
        <div className="flex flex-col gap-1 xl:col-span-2 xl:gap-0">
          <label htmlFor="service">Choose a service</label>
          <select
            id="service"
            name="service"
            className="rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2"
          >
            <option value="House Cleaning">House Cleaning</option>
            <option value="Deep Cleaning">Deep Cleaning</option>
            <option value="Office & Commercial Cleaning">
              Office & Commercial Cleaning
            </option>
            <option value="Carpet Cleaning">Carpet Cleaning</option>
            <option value="Move In/Out Cleaning">Move In/Out Cleaning</option>
            <option value="Post Construction Cleaning">
              Post Construction Cleaning
            </option>
          </select>
          {/* <input type="text" id='service' className='rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2' /> */}
        </div>
        <input
          type="hidden"
          name="submitted_at_local"
          value={new Date().toLocaleString()}
        />
        <input
          type="hidden"
          name="timezone"
          value={Intl.DateTimeFormat().resolvedOptions().timeZone}
        />
        <div className="xl:col-span-2 my-2">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
            onChange={onCaptchaChange}
          />
        </div>
        <p className="w-full text-xs xl:col-span-2">
          By submitting this form, you agree to the processing of your personal
          data in accordance with the General Data Protection Regulation and our
          Privacy Policy.
        </p>
        <Button
          type="submit"
          disabled={isSubmitting}
          className={`rounded-full bg-black text-white w-48 h-14 mt-2 p-2 flex flex-row justify-between items-center text-sm group ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          Get free quote
          <Image
            src="/images/svg/arrow-2.svg"
            alt="arrow right"
            width={16}
            height={16}
            className="ml-2 size-10 group-hover:translate-x-1 transition-transform"
          />
        </Button>
      </form>
      <ToastContainer toastClassName={"bg-background"} />
    </div>
  );
};

export default FormContainer;
