import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import bg from "../../../assets/img/bg7.png"
import bg2 from "../../../assets/img/bg2.png"
import userImg from "../../../assets/img/w4.png";
import { FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

// --- SVG Icon Components ---
const PhoneIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const LocationIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const MailIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

function Contact() {
    const heroRef = useRef(null);
    const formSectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // --- Hero Animations ---
            gsap.timeline({
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top 70%',
                }
            })
                .from(heroRef.current.querySelector('h1'), { opacity: 0, y: -50, duration: 1, ease: 'power3.out' })
                .from(heroRef.current.querySelector('p'), { opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' }, '-=0.8')
                .from(heroRef.current.querySelectorAll('.contact-card'), {
                    opacity: 0, y: 50, duration: 1, stagger: 0.2, ease: 'power3.out'
                }, '-=0.6');
            // --- Form Animations ---
            gsap.timeline({
                scrollTrigger: {
                    trigger: formSectionRef.current,
                    start: 'top 70%',
                }
            })
                .from(formSectionRef.current.querySelector('h2'), { opacity: 0, y: -50, duration: 1, ease: 'power3.out' })
                .from(formSectionRef.current.querySelector('p'), { opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' }, '-=0.8')
                .from(formSectionRef.current.querySelectorAll('.form-group'), {
                    opacity: 0, y: 50, duration: 0.8, stagger: 0.2, ease: 'power3.out'
                }, '-=0.5')
                .from(formSectionRef.current.querySelector('button'), { opacity: 0, scale: 0.8, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.5');
        });

        return () => ctx.revert();
    }, []);

    // State for form data, submission status, and feedback message
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState(null);

    // General handler for all input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handler for form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage(null);

        // --- Simulated API Call ---
        setTimeout(() => {
            // In a real application, you would send formData to a backend here.
            console.log('Form submitted:', formData);
            setIsSubmitting(false);

            // Show success message
            setSubmitMessage({
                type: 'success',
                text: 'Message sent successfully! We will be in touch shortly.'
            });
            setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
        }, 1500);
    };

    // Reusable Input Field Component
    const InputField = ({ fieldname, label, type = 'text', placeholder, value, onChange }) => (
        <div className="form-group">
            <label htmlFor={fieldname} className="block text-sm font-extrabold text-white mb-2 transition-colors duration-200">
                {label}
            </label>
            <input
                type={type}
                id={fieldname}
                name={fieldname}
                value={value}
                onChange={onChange}
                className="block w-full px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800
                   focus:border-indigo-500 focus:ring-4 focus:ring-indigo-400 focus:outline-none
                   shadow-sm transition duration-300 ease-in-out hover:border-indigo-300"
                placeholder={placeholder}
                required
            />
        </div>
    );

    // Reusable Textarea Field Component
    const TextareaField = ({ fieldname, label, placeholder, value, onChange, rows = 5 }) => (
        <div className="form-group">
            <label htmlFor={fieldname} className="block text-sm font-extrabold text-white mb-2 transition-colors duration-200">
                {label}
            </label>
            <textarea
                id={fieldname}
                name={fieldname}
                rows={rows}
                value={value}
                onChange={onChange}
                className="block w-full px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800
                   focus:border-indigo-500 focus:ring-4 focus:ring-indigo-400 focus:outline-none
                   shadow-sm transition duration-300 ease-in-out hover:border-indigo-300 resize-none"
                placeholder={placeholder}
                required
            ></textarea>
        </div>
    );
    return (
        <div className="bg-slate-900">
            {/* ===== Hero Section ===== */}
            <section ref={heroRef} className="  text-white relative py-24 md:py-14  flex items-center justify-center text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br  opacity-85" style={{
                    background: `url(${bg})`, backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}></div>
                {/* <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 opacity-60"></div> */}
                {/* <div className="absolute inset-0 pattern-bg"></div> */}
                {/* <style>{`.pattern-bg { background-image: radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 20%); background-size: 30px 30px; }`}</style> */}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-4">
                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight drop-shadow-lg">Get in Touch</h1>
                    <p className="mt-6 text-lg sm:text-xl text-indigo-200 max-w-3xl mx-auto">
                        We're here to help and answer any question you might have. We look forward to hearing from you.
                    </p>
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Contact Cards */}
                        <div className="contact-card bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg transform transition-transform duration-300 hover:-translate-y-2">
                            <LocationIcon className="w-10 h-10 mx-auto text-indigo-400 mb-4" />
                            <h3 className="text-xl font-bold">Our Office</h3>
                            <p className="text-indigo-200 mt-2">123 Innovation Drive, Tech City</p>
                        </div>
                        <div className="contact-card bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg transform transition-transform duration-300 hover:-translate-y-2">
                            <MailIcon className="w-10 h-10 mx-auto text-indigo-400 mb-4" />
                            <h3 className="text-xl font-bold">Email Us</h3>
                            <p className="text-indigo-200 mt-2">info@wev.com</p>
                        </div>
                        <div className="contact-card bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg transform transition-transform duration-300 hover:-translate-y-2">
                            <PhoneIcon className="w-10 h-10 mx-auto text-indigo-400 mb-4" />
                            <h3 className="text-xl font-bold">Call Us</h3>
                            <p className="text-indigo-200 mt-2">(123) 456-7890</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== Contact Form Section ===== */}
            {/* <section ref={formSectionRef} className="py-20 sm:py-24 bg-slate-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Send a Message</h2>
                            <p className="mt-4 text-lg text-slate-600">Fill out the form below and we'll get back to you as soon as possible.</p>
                        </div>
                        <form className="bg-white p-8 md:p-10 rounded-xl shadow-2xl space-y-6 border-4 border-indigo-500">
                            <div className="grid sm:grid-cols-2 gap-6 form-group">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                    <input type="text" id="name" name="name" className="block w-full px-4 py-3 rounded-md bg-slate-50 border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition" placeholder="Alex Johnson" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                    <input type="email" id="email" name="email" className="block w-full px-4 py-3 rounded-md bg-slate-50 border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition" placeholder="you@example.com" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                                <input type="text" id="subject" name="subject" className="block w-full px-4 py-3 rounded-md bg-slate-50 border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition" placeholder="Question about a course" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                                <textarea id="message" name="message" rows="6" className="block w-full px-4 py-3 rounded-md bg-slate-50 border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition" placeholder="Your message..."></textarea>
                            </div>
                            <div className="text-center pt-4">
                                <button type="submit" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-12 rounded-full text-lg transition-all transform hover:scale-105 duration-300 shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-300">
                                    Submit Form
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section> */}
            {/* <section ref={formSectionRef} className="py-24 sm:py-36 bg-slate-50 min-h-screen flex items-center justify-center font-['Inter']"> */}
            <section className="bg-white px-4 py-12 md:py-20">
                <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center md:justify-between gap-12">
                    {/* Left: Image & Gradient Background */}
                    <div className="relative flex-shrink-0 flex flex-col items-center w-full md:w-auto">
                        {/* Background SVG */}
                        <div className="absolute -top-6 -left-6 w-64 h-64 z-0">
                            <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <ellipse cx="160" cy="140" rx="130" ry="110" fill="#E9D3F7" />
                                <ellipse cx="200" cy="170" rx="90" ry="90" fill="#F9D1DF" opacity="0.9" />
                                <ellipse cx="110" cy="210" rx="80" ry="70" fill="#CBA6F7" opacity="0.7" />
                            </svg>
                        </div>

                        {/* User Image */}
                        <img
                            src={userImg}
                            alt="profile"
                            className="w-36 h-36 rounded-lg object-cover relative z-10 border-4 border-white shadow-xl"
                        />

                        {/* Info Card */}
                        <div className="relative z-20 mt-6 bg-gradient-to-r from-purple-400 to-orange-200 text-white rounded-2xl px-6 py-4 shadow-lg w-80">
                            <p className="text-base mb-3">
                                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                            <div className="flex gap-5 ">
                                <a href="#" className="hover:text-purple-900 text-3xl" aria-label="Facebook">
                                    <FaFacebook />
                                </a>
                                <a href="#" className="hover:text-purple-900 text-3xl" aria-label="Twitter (X)">
                                    <FaXTwitter />
                                </a>
                                <a href="#" className="hover:text-purple-900 text-3xl" aria-label="YouTube">
                                    <FaYoutube />
                                </a>
                                <a href="#" className="hover:text-purple-900 text-3xl" aria-label="Instagram">
                                    <FaInstagram />
                                </a>
                            </div>


                        </div>
                    </div>

                    {/* Right: Text Content */}
                    <div className="md:w-1/2 w-full text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-purple-800 leading-tight mb-4">
                            We are a<br />partnership based model
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Article evident arrived express highest men did boy. Mistress sensible entirely am so. Quick can manor smart money hopes worth too. Comfort produce husband boy her had hearing. Law others theirs passed but wishes. You day real less till dear read.
                        </p>
                        <div className="italic text-sm text-gray-400 mb-8">Image from Freepik</div>

                        {/* Call Us Card */}
                        <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-300 to-pink-300 flex items-center justify-center">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-sm text-gray-600 font-medium">Call Us Anytime</div>
                                <div className="text-2xl text-purple-700 font-bold">+91 555 77 88</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                ref={formSectionRef}
                className="py-24 sm:py-14 bg-indigo-300   min-h-screen flex items-center justify-center font-['Inter']"
                style={{
                    background: `url(${bg2})`, backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        {/* Header Section */}
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-6xl font-bold text-white">Send a Message</h2>
                            <p className="mt-4 text-lg text-white">Fill out the form below and we'll get back to you as soon as possible.</p>
                        </div>

                        {/* <form
                            onSubmit={handleSubmit}
                            className="bg-white p-8 md:p-14 rounded-3xl shadow-2xl shadow-slate-300/50 space-y-8 border-4 border-indigo-500 
                       transform transition-all duration-500 hover:shadow-indigo-300/60"
                        > */}
                        <form
                            onSubmit={handleSubmit}
                            className="bg-slate-900/70 backdrop-blur-sm p-8 md:p-14 rounded-3xl shadow-2xl shadow-purple-900/50 space-y-8 border border-indigo-700
                       transform transition-all duration-500 hover:shadow-purple-700/60"
                        >
                            {/* Submission Message Alert */}
                            {submitMessage && (
                                <div
                                    className={`p-4 rounded-xl text-center font-semibold ${submitMessage.type === 'success'
                                        ? 'bg-green-100 text-green-700 border border-green-300'
                                        : 'bg-red-100 text-red-700 border border-red-300'
                                        }`}
                                >
                                    {submitMessage.text}
                                </div>
                            )}

                            {/* Name and Email in a responsive grid */}
                            <div className="grid sm:grid-cols-2 gap-8">
                                <InputField
                                    fieldname="name"
                                    label="Full Name"
                                    placeholder="Alex Johnson"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                <InputField
                                    fieldname="email"
                                    label="Email Address"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Subject Field */}
                            <InputField
                                fieldname="subject"
                                label="Subject"
                                placeholder="Question about a course"
                                value={formData.subject}
                                onChange={handleChange}
                            />

                            {/* Message Textarea */}
                            <TextareaField
                                fieldname="message"
                                label="Message"
                                placeholder="Your message goes here..."
                                value={formData.message}
                                onChange={handleChange}
                            />

                            {/* Submit Button */}
                            <div className="text-center pt-6">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`
                  w-full sm:w-auto inline-flex items-center justify-center
                  bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-extrabold py-4 px-12 rounded-full text-lg
                  transition-all duration-300 ease-in-out shadow-2xl shadow-indigo-400/50
                  hover:from-indigo-700 hover:to-indigo-800 hover:shadow-indigo-500/70
                  focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-white
                  ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'transform hover:scale-[1.05]'}
                `}
                                >
                                    {isSubmitting ? (
                                        <>
                                            {/* SVG Spinner for loading state */}
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Your Message'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Contact;
