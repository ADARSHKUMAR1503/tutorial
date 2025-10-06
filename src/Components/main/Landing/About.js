import React, { useState, useEffect, useCallback } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../../firebaseConfig';
import landimage from "../../../assets/img/image1.png"
import landimage2 from "../../../assets/img/image2.png"
import landimage3 from "../../../assets/img/image3.png"
import { Player } from '@lottiefiles/react-lottie-player';
import animationData from "../../../assets/img/Live chatbot.json"
import logo from "../../../assets/img/w11.png"
const CodeIcon = () => (
    <svg className="w-12 h-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);
const VideoIcon = () => (
    <svg className="w-12 h-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);
const CommunityIcon = () => (
    <svg className="w-12 h-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

function About() {
    const teamMembers = [
        { name: 'Adarsh Kumar', role: 'Founder & CEO', image: 'https://placehold.co/400x400/334155/e2e8f0?text=Adarsh' },
        { name: 'Aswanth Kumar', role: 'Co-Founder', image: 'https://placehold.co/400x400/94a3b8/1e293b?text=Aswanth' },
        { name: 'Arjun Kumar', role: 'Co-Founder', image: 'https://placehold.co/400x400/475569/f1f5f9?text=Arjun' },
    ];

    const features = [
        { title: "Curated Content", text: "We hand-pick the best tech tutorials and courses from across the web, so you don't have to.", icon: <VideoIcon /> },
        { title: "Hands-on Projects", text: "Apply what you learn with real-world projects designed to build a standout portfolio.", icon: <CodeIcon /> },
        { title: "Supportive Community", text: "Connect with peers, ask questions, and collaborate with fellow tech enthusiasts.", icon: <CommunityIcon /> }
    ];

    return (
        <div className="bg-slate-50">
            {/* ===== Hero Section ===== */}
            <section className="relative bg-indigo-600 text-white py-20 md:py-16">
                <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight flex items-center  justify-center">
                        About
                        <img src={logo} alt="" style={{ width: '120px' }} className="ml-4 rounded-2xl" />
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-indigo-200 max-w-3xl mx-auto">
                        Our mission is to make high-quality technology education accessible to everyone, everywhere. We believe in learning by doing.
                    </p>
                </div>
            </section>

            {/* ===== What We Offer Section ===== */}
            <section id="features" className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                            What We Offer
                        </h2>
                        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                            A better way to learn, build, and connect in the tech world.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {features.map((feature, i) => (
                            <div key={i} className="text-center p-8 bg-white rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-indigo-100 mx-auto mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-semibold text-slate-800 mb-3">{feature.title}</h3>
                                <p className="text-slate-600">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== Meet the Team Section ===== */}
            <section className="bg-white py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Meet Our Team</h2>
                        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                            The passionate individuals dedicated to your learning journey.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="group">
                                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="mt-6 text-xl font-semibold text-slate-800">{member.name}</h3>
                                <p className="text-indigo-600 font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA Section ===== */}
            <section className="py-20 sm:py-24 bg-slate-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Ready to Start Learning?</h2>
                    <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                        Join thousands of learners and take the next step in your tech career today.
                    </p>
                    <div className="mt-8">
                        <a href="#" className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 px-10 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg">
                            Explore Our Courses
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}


export default About
