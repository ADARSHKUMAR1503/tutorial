import React from 'react';
import landimage from "../../../assets/img/Gemini_Generated_Image.png"
import landimage2 from "../../../assets/img/generated-image.png"

function Home() {
    console.log("Home component rendered");

    return (
        <>
            <section>
                {/* Hero Section with Background Image */}
                <div
                    className="h-[100vh] flex items-center justify-center bg-cover bg-center"
                    style={{ backgroundImage: `url(${landimage2})`, opacity: 0.4 }}
                >
                    {/* Child container with 60% height of the parent */}
                    <div className="h-[80%] w-full max-w-8xl flex px-6 py-12  bg-opacity-80 rounded-md shadow-md">
                        {/* Left Side - About */}
                        <div className="w-1/2  bg-red-300">
                            <div className=" h-[95%] flex items-center justify-center bg-yellow-300 m-4 ">

                                <h2 className="text-2xl font-bold text-gray-800 mb-4">About</h2>
                                <p className="text-gray-700">
                                    This is the about section. You can add more descriptive text here about the tutorial or the purpose of the page.
                                </p>
                            </div>
                        </div>

                        {/* Right Side - Video */}
                        <div className="w-1/2 pl-4">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Video</h2>
                            <p className="text-gray-700">
                                This is the video section. You can add embedded videos or links to video tutorials here.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            <section>

                {/* Videos Section */}
                <div className="min-h-screen flex items-center justify-center bg-white">
                    <h2 className="text-3xl text-gray-800 font-semibold">
                        Videos
                    </h2>
                </div>
            </section>
        </>
    );
}

export default Home;
