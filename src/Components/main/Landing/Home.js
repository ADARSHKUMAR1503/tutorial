import React, { useState, useEffect, useCallback } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../../firebaseConfig';
import { Link, NavLink, useNavigate } from "react-router-dom";

import landimage from "../../../assets/img/image1.png"
import landimage2 from "../../../assets/img/image2.png"
import landimage3 from "../../../assets/img/image3.png"
import { Player } from '@lottiefiles/react-lottie-player';
import animationData from "../../../assets/img/Live chatbot.json"
// import animationData from '../../../assets/lotties/your-animation.json';

// --- Helper Components ---

// Custom hook for autoplay functionality
const GOOGLE_API_KEY = "AIzaSyAWI8km_zGRWeEkU2xV-a27CfKf5PCUjOI";

// const useAutoplay = (callback, delay) => {
//     const savedCallback = React.useRef();

//     useEffect(() => {
//         savedCallback.current = callback;
//     }, [callback]);

//     useEffect(() => {
//         if (delay !== null) {
//             const id = setInterval(() => savedCallback.current(), delay);
//             return () => clearInterval(id);
//         }
//     }, [delay]);
// };

// SVG Icon for Carousel Arrows
const ArrowIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

function getPlaylistId(url) {
    const urlObj = new URL(url);
    return urlObj.searchParams.get("list");
}
function Home() {
    const [topics, setTopics] = useState([]);
    const testimonials = [
        {
            title: "All-in-One Tech Learning",
            text: "Explore curated YouTube tutorials on top technologies like React, Python, and more all in one place. Learn at your own pace with trusted resources.",
            image: landimage
        },
        {
            title: "Master Coding Skills",
            text: "Projects and video lessons to sharpen your real-world coding skills, from beginner to advanced. Track progress and build your portfolio.",
            image: landimage2
        },
        {
            title: "Community & Collaboration",
            text: "Connect with fellow learners, share your projects, and get feedback from a supportive community of developers and tech enthusiasts.",
            image: landimage3
        },
    ];

    const [thumbnails, setThumbnails] = useState({});
    const [playlist, setPlaylist] = useState([]);
    // --- Custom Carousel State & Logic ---
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    }, [testimonials.length]);

    const prevSlide = () => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    // Use the custom autoplay hook
    // useAutoplay(nextSlide, 5000);
    useEffect(() => {
        const fetchData = async () => {
            const querySnapshot = await getDocs(collection(db, 'playlists'));
            const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setPlaylist(data);
            console.log("data", data);

        };

        fetchData();
    }, []);
    useEffect(() => {
        const fetchThumbnails = async () => {
            const newThumbs = {};
            for (let item of playlist) {
                const playlistId = getPlaylistId(item.link);
                const apiURL = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=1&key=${GOOGLE_API_KEY}`;

                try {
                    const res = await fetch(apiURL);
                    const data = await res.json();
                    if (data.items && data.items.length > 0) {
                        const thumbnailUrl = data.items[0].snippet.thumbnails.medium.url;
                        newThumbs[playlistId] = thumbnailUrl;
                    }
                } catch (error) {
                    console.error("Error fetching playlist thumbnail:", error);
                }
            }

            setThumbnails(newThumbs);
        };

        if (playlist.length > 0) {
            fetchThumbnails();
        }
    }, [playlist]);
    useEffect(() => {
        const fetchTopics = async () => {
            const querySnapshot = await getDocs(collection(db, "TopTopics"));
            const data = querySnapshot.docs.map(doc => doc.data().topic);
            setTopics(data);
        };
        fetchTopics();
    }, []);
    return (
        <div className="bg-slate-50 text-slate-800">
            {/* ===== Hero Section ===== */}
            <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center text-white overflow-hidden">
                {/* Background Image & Overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out"
                    style={{
                        backgroundImage: `url('https://placehold.co/1920x1080/1e293b/f8fafc?text=Welcome')`,
                        transform: 'scale(1.05)'
                    }}
                ></div>
                <div className="absolute inset-0 bg-slate-900 bg-opacity-60 backdrop-blur-sm"></div>

                {/* Content Container */}
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    {/* <div className="grid lg:grid-cols-2 gap-12 items-center"> */}
                    <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center">

                        {/* Left Side: Carousel */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20">
                            <div className="relative overflow-hidden h-[450px] md:h-[500px]">
                                {testimonials.map((t, index) => (
                                    <div
                                        key={index}
                                        className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${index === currentIndex
                                            ? 'opacity-100 translate-x-0'
                                            : 'opacity-0 translate-x-full'
                                            }`}
                                    >
                                        {index === currentIndex && (
                                            <div className="flex flex-col h-full">
                                                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white leading-tight">{t.title}</h2>
                                                <div className="flex-grow grid md:grid-cols-2 gap-6 items-center mt-4">
                                                    <p className="text-slate-200 text-3xl leading-relaxed">{t.text}</p>
                                                    <div className="w-full h-48 md:h-full rounded-lg overflow-hidden">
                                                        <img src={t.image} alt={t.title} className="w-full h-full object-cover" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {/* Carousel Controls */}
                            <div className="flex justify-between items-center mt-6">
                                <button onClick={prevSlide} className="p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors duration-300 transform active:scale-90">
                                    <ArrowIcon className="h-6 w-6 text-white transform rotate-180" />
                                </button>
                                <div className="flex space-x-2">
                                    {testimonials.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => goToSlide(index)}
                                            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'}`}
                                        ></button>
                                    ))}
                                </div>
                                <button onClick={nextSlide} className="p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors duration-300 transform active:scale-90">
                                    <ArrowIcon className="h-6 w-6 text-white" />
                                </button>
                            </div>
                        </div>

                        {/* Right Side: Welcome Text */}
                        <div className="text-center lg:text-left">
                            {/* <div className="w-full aspect-video max-w-3xl mx-auto lg:mx-0 rounded-xl overflow-hidden shadow-2xl border border-white/10">
                                <iframe
                                    className="w-full h-full"
                                    src={video}
                                    title="Embedded Video"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div> */}
                            <div className="w-full aspect-video max-w-3xl mx-auto lg:mx-0 rounded-xl  ">
                                <Player
                                    autoplay
                                    loop
                                    src={animationData}
                                    className="w-full h-full"
                                />

                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* <section className='mt-4'>
                <div className="text-center lg:text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-indigo-500">
                        Unlock Your Potential
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-black max-w-6xl mx-auto ">
                        This is the video section. You can add embedded videos or links to video tutorials here. Explore our platform to enhance your skills and achieve your goals.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center ">
                        <a href="#videos" className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg">
                            Explore Videos
                        </a>
                        <a href="#" className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg">
                            Get Started
                        </a>
                    </div>
                </div>
            </section> */}
            <section className='mt-4'>
                <div className="text-center lg:text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-indigo-500 mb-8">
                        Unlock Your Potential
                    </h1>

                    {/* Topic Buttons */}
                    {/* <div className="flex flex-wrap justify-center gap-7 max-w-7xl mx-auto">
                        {[
                            'Python', 'React', 'JavaScript', 'AWS', 'HTML', 'CSS', 'Node.js', 'Docker', 'MongoDB',
                            'Java', 'TypeScript', 'Next.js', 'Firebase', 'Git', 'Tailwind CSS', 'C#', 'Data science',
                            'SQL',
                        ].map((topic, index) => (
                            <Link to={`/detailedpage/${encodeURIComponent(topic)}`} key={index}>
                                <button
                                    className="border border-indigo-500 text-indigo-500 bg-white font-medium px-5 py-2 rounded-full text-sm sm:text-base hover:bg-indigo-500 hover:text-white transition duration-300"
                                >
                                    {topic}
                                </button>
                            </Link>
                        ))}
                    </div> */}
                    <div className="flex flex-wrap justify-center gap-7 max-w-7xl mx-auto">
                        {topics.map((topic, index) => (
                            <Link to={`/detailedpage/${encodeURIComponent(topic)}`} key={index}>
                                <button
                                    className="border border-indigo-500 text-indigo-500 bg-white font-medium px-5 py-2 rounded-full text-sm sm:text-base hover:bg-indigo-500 hover:text-white transition duration-300"
                                >
                                    {topic}
                                </button>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== Videos Section ===== */}
            <section id="videos" className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                            Featured Topics
                        </h2>
                        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                            Hand-picked content to get you started on your learning journey.
                        </p>
                    </div>

                    {/* Video Grid */}
                    {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
                                <div className="relative">
                                    <img src={`https://placehold.co/600x340/e2e8f0/334155?text=Video+${i + 1}`} alt={`Video ${i + 1}`} className="w-full h-auto object-cover" />
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Awesome Video Title {i + 1}</h3>
                                    <p className="text-slate-600">A short and engaging description of what this video is about.</p>
                                </div>
                            </div>
                        ))}
                    </div> */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {playlist.map((item, i) => {
                            const playlistId = getPlaylistId(item.link);
                            const thumbnail = thumbnails[playlistId] || `https://placehold.co/600x340?text=${encodeURIComponent(item.title)}`;
                            // Use a placeholder image or custom one if you have a way to get first video ID
                            // const thumbnail = `https://placehold.co/600x340/e2e8f0/334155?text=${encodeURIComponent(item.title)}`;
                            // const thumbnail = `https://picsum.photos/600/340?random=${i}`;

                            return (
                                <a
                                    key={i}
                                    href={`/playlist/${playlistId}`} // route to playlist page
                                    className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group"
                                >
                                    <div className="relative">
                                        <img
                                            src={thumbnail}
                                            alt={item.title}
                                            className="w-full h-auto object-cover"
                                        />

                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-xl font-semibold text-slate-800 mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-600">{item.text}</p>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home
