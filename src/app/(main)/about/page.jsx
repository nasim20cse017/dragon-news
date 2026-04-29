import React from 'react';

export const metadata = {
  title: "Dragon News - About",
  description: "Best News Portal in Bangladesh",
};

const AboutPage = () => {

    

    return (
            <div className="mt-8 min-h-screen bg-gray-50 px-6 py-12 flex justify-center">
                <div className="max-w-4xl w-full">

                    {/* Header */}
                    <h1 className="text-center text-4xl md:text-5xl font-bold text-gray-900 font-serif">
                        About Us
                    </h1>

                    <p className="text-center mt-4 text-gray-600 text-lg">
                        Delivering truth, clarity, and stories that matter.
                    </p>

                    {/* Divider */}
                    <div className="w-20 mx-auto h-1 bg-black mt-6 mb-10"></div>

                    {/* Content */}
                    <div className="space-y-6 text-gray-700 leading-relaxed">

                        <p>
                            Welcome to <span className="font-semibold">Daily News</span>, your trusted source for
                            the latest updates from around the world. We are committed to
                            delivering accurate, timely, and unbiased news across politics,
                            technology, business, sports, and more.
                        </p>

                        <p>
                            Our mission is simple — to keep you informed with stories that
                            matter. In a fast-changing world, we aim to provide clarity and
                            insight, helping you stay ahead with reliable journalism.
                        </p>

                        <p>
                            Our team of dedicated writers and editors work around the clock to
                            bring you breaking news, in-depth analysis, and exclusive reports.
                        </p>

                    </div>

                    {/* Sections */}
                    <div className="grid md:grid-cols-3 gap-6 mt-12">

                        <div className="p-6 bg-white rounded-2xl shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">🎯 Our Mission</h3>
                            <p className="text-sm text-gray-600">
                                To provide truthful and impactful journalism that informs and empowers people.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-2xl shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">🌍 Our Vision</h3>
                            <p className="text-sm text-gray-600">
                                To become a leading digital news platform trusted worldwide.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-2xl shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">📰 What We Cover</h3>
                            <p className="text-sm text-gray-600">
                                Politics, technology, business, sports, health, and global affairs.
                            </p>
                        </div>

                    </div>

                    {/* Footer */}
                    <div className="mt-16 text-center text-gray-400 text-sm">
                        © {new Date().getFullYear()} The Dragon News. All rights reserved.
                    </div>

                </div>
            </div>
    );
};

export default AboutPage;