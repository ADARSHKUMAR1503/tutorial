import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useParams } from "react-router-dom";

const languageOrder = [
    "tamil", "english", "telugu", "hindi", "malayalam", "kannada"
];
const GOOGLE_API_KEY = "AIzaSyAWI8km_zGRWeEkU2xV-a27CfKf5PCUjOI";

function getPlaylistId(url) {
    if (!url) return "";
    try {
        const urlObj = new URL(url);
        return urlObj.searchParams.get("list");
    } catch {
        return "";
    }
}
const getMockWebResources = (topic) => {
    const defaultText = `Explore tutorials, documentation, and community insights to master ${topic} programming step-by-step.`;
    switch (topic) {
        case 'Python': return [
            { title: "Python Official Docs", url: "#", text: "The definitive source for all Python language, library, and framework documentation." },
            { title: "Real Python Tutorials", url: "#", text: "High-quality, hands-on Python tutorials and training for the ambitious programmer." },
            { title: "Data Science with Python", url: "#", text: "Learn how to use Python's powerful libraries for data analysis and machine learning." },
        ];
        case 'Java': return [
            { title: "TutorialsPoint Java", url: "#", text: "Master Java programming step-by-step with easy tutorials from TutorialsPoint." },
            { title: "Oracle Java Docs", url: "#", text: "The official documentation and APIs for the entire Java ecosystem." },
            { title: "Spring Framework Guide", url: "#", text: "Deep dive into enterprise Java development with the Spring and Spring Boot frameworks." },
        ];
        case 'React': return [
            { title: "React Official Docs", url: "#", text: "The new official documentation for modern component-based React development." },
            { title: "Tailwind CSS Integration", url: "#", text: "Learn how to effectively style your React components using Tailwind CSS utility classes." },
            { title: "Advanced React Patterns", url: "#", text: "Explore hooks, state management, and performance optimization techniques." },
        ];
        default: return [
            { title: `${topic} Fundamentals`, url: "#", text: `A comprehensive guide to the core concepts and fundamental knowledge of ${topic}.` },
            { title: `${topic} Best Practices`, url: "#", text: `Learn industry-standard coding practices and common design patterns for ${topic}.` },
            { title: `${topic} Community & Forums`, url: "#", text: `Connect with other developers, ask questions, and share knowledge about ${topic}.` },
        ];
    }
};
const Detailedpage = () => {
    const { topic } = useParams();
    const [sidebarTopics, setSidebarTopics] = useState([]);
    const [selectedTopic, setSelectedTopic] = useState(topic || "Python");
    const [playlistsByLang, setPlaylistsByLang] = useState({});
    const [allPlaylistsByLang, setAllPlaylistsByLang] = useState({});
    const [thumbnails, setThumbnails] = useState({});
    const [contentView, setContentView] = useState("video");
    const [viewAllLang, setViewAllLang] = useState({});
    const webResources = getMockWebResources(selectedTopic);
    // Sidebar topics
    useEffect(() => {
        const fetchTopics = async () => {
            const querySnapshot = await getDocs(collection(db, "TopTopics"));
            setSidebarTopics(querySnapshot.docs.map(doc => doc.data().topic));
        };
        fetchTopics();
    }, []);
    // Fetch playlists for selected topic.
    useEffect(() => {
        const fetchPlaylists = async () => {
            const snap = await getDocs(collection(db, "playlists"));
            const grouped = {};
            snap.forEach(doc => {
                const item = doc.data();
                const lang = (item.language || "").toLowerCase().trim();
                const dbTopic = (item.topic || "").toLowerCase().trim();
                const selTopic = (selectedTopic || "").toLowerCase().trim();
                if (dbTopic === selTopic && lang) {
                    if (!grouped[lang]) grouped[lang] = [];
                    grouped[lang].push({
                        ...item,
                        viewcount: isNaN(Number(item.viewcount)) ? 0 : Number(item.viewcount),
                    });
                }
            });
            // Save all sorted playlists
            const allSorted = {};
            Object.keys(grouped).forEach(lang => {
                allSorted[lang] = grouped[lang].sort((a, b) => b.viewcount - a.viewcount);
            });
            setAllPlaylistsByLang(allSorted);

            // By default, LIMIT to top 4
            const limitedGrouped = {};
            Object.keys(allSorted).forEach(lang => {
                limitedGrouped[lang] = allSorted[lang].slice(0, 4);
            });
            setPlaylistsByLang(limitedGrouped);
            setViewAllLang({}); // Reset viewAllLang when topic changes
        };
        fetchPlaylists();
    }, [selectedTopic]);
    // Thumbnails for visible playlists
    useEffect(() => {
        const allPlaylists = Object.values(playlistsByLang).flat();
        if (!allPlaylists.length) return;
        const fetchThumbs = async () => {
            const newThumbs = {};
            for (const item of allPlaylists) {
                const playlistId = getPlaylistId(item.link);
                if (!playlistId) continue;
                const apiURL = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=1&key=${GOOGLE_API_KEY}`;
                try {
                    const res = await fetch(apiURL);
                    const data = await res.json();
                    if (data.items && data.items.length > 0) {
                        newThumbs[playlistId] = data.items[0].snippet.thumbnails.medium.url;
                    }
                } catch { }
            }
            setThumbnails(newThumbs);
        };
        fetchThumbs();
    }, [playlistsByLang]);
    // Handle 'view all' per language
    const handleViewAll = (lang) => {
        setViewAllLang(prev => {
            const isViewingAll = !!prev[lang];
            // If currently viewing all, revert to top 4, else show all
            setPlaylistsByLang((prevPlaylists) => ({
                ...prevPlaylists,
                [lang]: isViewingAll
                    ? allPlaylistsByLang[lang].slice(0, 4)
                    : allPlaylistsByLang[lang]
            }));
            return { ...prev, [lang]: !isViewingAll };
        });
    };
    const getWebPlaceholder = (index) => {
        const colors = ['4f46e5', '22c55e', 'ef4444', 'f97316', '3b82f6'];
        const color = colors[index % colors.length];
        return `https://placehold.co/400x200/${color}/ffffff?text=${encodeURIComponent(selectedTopic)}`;
    };
    return (
        <div className="min-h-screen bg-gray-50 font-sans p-4 lg:p-8">
            <div className="flex flex-col lg:flex-row mx-2 rounded-xl shadow-2xl overflow-hidden bg-white">
                <nav className="lg:w-64 w-full p-6 bg-white lg:bg-indigo-700 text-gray-900 lg:text-white border-b-4 lg:border-b-0 lg:border-r-4 border-indigo-200 shadow-lg lg:shadow-xl flex flex-wrap lg:flex-col gap-2 lg:h-auto">
                    <h2 className="text-xl font-bold mb-4 w-full text-indigo-700 lg:text-white border-b lg:border-b-0 pb-2">Options</h2>
                    <div className="flex flex-wrap lg:flex-col gap-2 w-full">
                        {sidebarTopics.map(t => (
                            <button
                                key={t}
                                onClick={() => { setSelectedTopic(t); setContentView("video"); }}
                                className={`text-left w-auto lg:w-full px-4 py-2 rounded-lg font-medium transition duration-200 cursor-pointer text-sm ${t === selectedTopic ? "bg-indigo-500 text-white shadow-md scale-[1.02]" : "bg-gray-200 lg:bg-indigo-600 text-gray-800 lg:text-indigo-100 hover:bg-indigo-600 hover:text-white"}`}
                            >{t}</button>
                        ))}
                    </div>
                </nav>
                <main className="flex-1 p-8 md:p-12">
                    <div className="mb-8 pb-4 border-b-2 border-indigo-100">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-indigo-700">{selectedTopic}</h1>
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-2">
                            <p className="text-lg text-gray-500 mb-4 sm:mb-0">Deep dive into the core concepts of {selectedTopic}.</p>
                            <div className="flex space-x-2">
                                <button onClick={() => setContentView("video")} className={`px-4 py-2 rounded-lg font-semibold text-sm tracking-wider transition duration-150 shadow-md ${contentView === "video" ? "bg-indigo-600 text-white" : "bg-white text-indigo-600 border border-indigo-300 hover:bg-indigo-50"}`}>Video Guide</button>
                                <button onClick={() => setContentView("web")} className={`px-4 py-2 rounded-lg font-semibold text-sm tracking-wider transition duration-150 shadow-md ${contentView === "web" ? "bg-indigo-600 text-white" : "bg-white text-indigo-600 border border-indigo-300 hover:bg-indigo-50"}`}>Web Summary</button>
                            </div>
                        </div>
                    </div>
                    {contentView === "video" && languageOrder.map(lang => {
                        const list = playlistsByLang[lang];
                        if (!list || list.length === 0) return null;
                        const isViewingAll = !!viewAllLang[lang];
                        return (
                            <div key={lang} style={{ marginBottom: "2rem" }}>
                                <div className="flex justify-between mb-6">
                                    <h2 className="text-2xl font-bold ">{lang.charAt(0).toUpperCase() + lang.slice(1)}</h2>
                                    <button
                                        onClick={() => handleViewAll(lang)}
                                        className="bg-white hover:bg-indigo-700 text-indigo-600  hover:text-white font-bold px-4 rounded-full shadow-md transition duration-200 ease-in-out transform "
                                    >
                                        {isViewingAll ? "Show less" : "View all"}
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                    {list.map((item, idx) => {
                                        const playlistId = getPlaylistId(item.link);
                                        const thumbnail = thumbnails[playlistId] || `https://placehold.co/600x340?text=${encodeURIComponent(item.title)}`;
                                        return (
                                            <a
                                                key={playlistId || idx}
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group"
                                            >
                                                <div className="relative">
                                                    <img
                                                        src={thumbnail}
                                                        alt={item.title}
                                                        className="w-full h-auto object-cover"
                                                        onError={e => {
                                                            e.target.onerror = null;
                                                            e.target.src = `https://placehold.co/600x340?text=${encodeURIComponent(item.title)}`;
                                                        }}
                                                    />
                                                </div>
                                                <div className="p-5">
                                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{item.title}</h3>
                                                    <p className="text-slate-600">{item.text}</p>
                                                </div>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                    {/* Web Summary */}
                    {contentView === 'web' && (
                        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 min-h-[400px] transition-opacity duration-300 ease-in-out">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                                Top Web Resources &amp; Tutorials for {selectedTopic}
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Dive into the best documentation, tutorials, and articles from the web community.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {webResources.map((item, i) => (
                                    <a
                                        key={i}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 group hover:shadow-2xl border border-gray-100">
                                        <div className="relative aspect-video">
                                            <img src={getWebPlaceholder(i)} alt={item.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="p-4">
                                            <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-800 mb-2">{selectedTopic}</span>
                                            <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-indigo-700">{item.title}</h3>
                                            <p className="text-sm text-slate-600 line-clamp-3">{item.text}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                            <p className="mt-10 pt-4 text-sm text-gray-400 border-t border-gray-100">
                                (These web resources are using simulated/mock data.)
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Detailedpage;




//  <a
//                                     href="https://www.tutorialspoint.com/java/index.htm"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="block border border-gray-200 rounded-lg overflow-hidden shadow hover:shadow-md transition duration-200"
//                                 >
//                                     <img src={javaImageBase64} alt="Java" className="w-50 h-48 object-contain" />

//                                     <div className="p-4 bg-white">
//                                         <h4 className="text-lg font-semibold text-indigo-600 mb-1">
//                                             Learn Java Fast & Free!
//                                         </h4>
//                                         <p className="text-sm text-gray-600">
//                                             Master Java programming step-by-step with easy tutorials from TutorialsPoint.
//                                         </p>
//                                     </div>
//                                 </a>