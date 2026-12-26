
"use client";

import { useState, type FormEvent } from "react";
import TextReveal from "@/components/animations/TextReveal";

const services = [
    "Architectural Visualization",
    "Interior Visualization",
    "3D Walkthrough",
    "CGI & Animation",
    "Product Visualization",
    "AR / VR Experiences",
    "Other",
];

export default function ContactForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        company: "",
        message: "",
    });

    const [status, setStatus] = useState("");

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            setStatus("Please enter a valid email address.");
            return;
        }

        if (!/^\+?[0-9\s()-]{7,15}$/.test(form.phone)) {
            setStatus("Please enter a valid phone number.");
            return;
        }

        setStatus(
            "Your details are validated. Connect your form API to submit this enquiry."
        );
    };

    const inputClass =
        "w-full border-0 border-b border-[#E5E5E0] bg-transparent px-0 py-4 font-body text-sm text-[#171717] outline-none transition-colors duration-300 placeholder:text-[#AAAAAA] focus:border-[#B9D52D]";

    const labelClass =
        "font-body text-[9px] font-medium uppercase tracking-[0.2em] text-[#777777]";

    return (
        <section data-dock-theme="light"
            id="contact-form"
            className="relative w-full overflow-hidden bg-white px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16"
        >
            <div className="mx-auto w-[1440px]">

                <TextReveal>
                    <div className="mb-16 border-b border-[#E8E8E5] pb-7 md:mb-20">
                        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#999999]">
                            01 / Start a Project
                        </span>

                        <h2 className="mt-6 font-display text-5xl leading-[1.05] text-[#171717] sm:text-6xl md:text-7xl">
                            Have a project
                            <br />
                            <span className="italic text-[#B9D52D]">
                                in mind?
                            </span>
                        </h2>
                    </div>
                </TextReveal>

                <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.5fr_0.7fr] lg:gap-24">

                    <TextReveal>
                        <form onSubmit={handleSubmit} className="w-full">

                            <div className="mb-12">
                                <div className="mb-8 flex items-center justify-between">
                                    <h3 className="font-display text-2xl text-[#171717]">
                                        Tell us about yourself
                                    </h3>
                                    <span className="font-body text-[9px] text-[#999999]">
                                        * REQUIRED
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">

                                    <div>
                                        <label htmlFor="name" className={labelClass}>
                                            Your Name *
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            required
                                            placeholder="Enter your name"
                                            value={form.name}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className={labelClass}>
                                            Email Address *
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            placeholder="you@example.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className={labelClass}>
                                            Phone Number *
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            inputMode="tel"
                                            required
                                            placeholder="+91 00000 00000"
                                            value={form.phone}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="company" className={labelClass}>
                                            Company / Studio
                                        </label>
                                        <input
                                            id="company"
                                            name="company"
                                            type="text"
                                            autoComplete="organization"
                                            placeholder="Company name (optional)"
                                            value={form.company}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                </div>
                            </div>

                            <div className="mb-12">
                                <h3 className="mb-8 font-display text-2xl text-[#171717]">
                                    About your project
                                </h3>

                                <div className="mb-8">
                                    <label htmlFor="service" className={labelClass}>
                                        What service are you looking for? *
                                    </label>

                                    <select
                                        id="service"
                                        name="service"
                                        required
                                        value={form.service}
                                        onChange={handleChange}
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="" disabled>
                                            Select a service
                                        </option>

                                        {services.map((service) => (
                                            <option key={service} value={service}>
                                                {service}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className={labelClass}>
                                        Tell us about your vision *
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        placeholder="Share a few details about your project, requirements and ideas..."
                                        value={form.message}
                                        onChange={handleChange}
                                        className={`${inputClass} resize-y`}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col items-start gap-5 border-t border-[#E8E8E5] pt-8 sm:flex-row sm:items-center sm:justify-between">

                                <p className="max-w-xs font-body text-[10px] leading-6 text-[#999999]">
                                    By submitting this form, you agree to be contacted
                                    regarding your project enquiry.
                                </p>

                                <button
                                    type="submit"
                                    className="group inline-flex h-14 w-full items-center justify-between gap-10 rounded-full bg-[#171717] px-7 font-body text-[10px] uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B9D52D] hover:text-[#171717] sm:w-auto"
                                >
                                    Send Enquiry
                                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                                        ↗
                                    </span>
                                </button>
                            </div>

                            {status && (
                                <p
                                    role="status"
                                    className="mt-5 font-body text-xs leading-6 text-[#777777]"
                                >
                                    {status}
                                </p>
                            )}

                        </form>
                    </TextReveal>

                    <TextReveal delay={0.15}>
                        <aside className="relative flex flex-col justify-between border-t border-[#E8E8E5] pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">

                            <div>
                                <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#999999]">
                                    Let's Connect
                                </span>

                                <h3 className="mt-6 font-display text-4xl leading-tight text-[#171717] md:text-5xl">
                                    Good things
                                    <br />
                                    start with a
                                    <br />
                                    <span className="italic text-[#B9D52D]">
                                        conversation.
                                    </span>
                                </h3>

                                <p className="mt-7 font-body text-sm leading-8 text-[#777777]">
                                    Have an idea, a question or a project to discuss?
                                    Our team would love to hear from you.
                                </p>
                            </div>

                            <div className="mt-16 space-y-9">

                                <div>
                                    <span className={labelClass}>
                                        Our Expertise
                                    </span>
                                    <p className="mt-3 font-body text-sm leading-7 text-[#555555]">
                                        Architecture · Interiors · CGI
                                        <br />
                                        Visualization · Immersive Experiences
                                    </p>
                                </div>

                                <div>
                                    <span className={labelClass}>
                                        Our Philosophy
                                    </span>
                                    <p className="mt-3 font-display text-2xl italic text-[#171717]">
                                        Beyond the Blueprint.
                                    </p>
                                </div>

                                <div className="border-t border-[#E8E8E5] pt-7">
                                    <span className="font-body text-[9px] uppercase tracking-[0.2em] text-[#999999]">
                                        DPIXEL / Design Pixels
                                    </span>

                                    <div className="mt-5 flex items-center gap-3">
                                        <span className="h-2 w-2 bg-[#B9D52D]" />
                                        <span className="font-body text-[10px] uppercase tracking-[0.15em] text-[#777777]">
                                            Available for creative collaborations
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </aside>
                    </TextReveal>

                </div>
            </div>
        </section>
    );
}
