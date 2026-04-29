import React from 'react';

export const metadata = {
  title: "Dragon News - Career",
  description: "Best News Portal in Bangladesh",
};

const CareerPage = () => {
    return (
       
            <div className="mt-8 min-h-screen bg-gray-50 px-6 py-12 flex justify-center">
                <div className="max-w-4xl w-full">

                    {/* Header */}
                    <h1 className="text-center text-4xl md:text-5xl font-bold text-gray-900 font-serif">
                        Careers
                    </h1>

                    <p className="text-center mt-4 text-gray-600 text-lg">
                        Join our team and help shape the future of journalism.
                    </p>

                    {/* Divider */}
                    <div className="w-20 mx-auto h-1 bg-black mt-6 mb-10"></div>

                    {/* Content */}
                    <div className="space-y-6 text-gray-700 leading-relaxed">

                        <p>
                            At <span className="font-semibold">The Dragon News</span>, we believe in the power of
                            storytelling and truthful reporting. We are always looking for
                            passionate, creative, and driven individuals to join our growing team.
                        </p>

                        <p>
                            Whether you're a journalist, developer, designer, or marketer,
                            we offer a dynamic environment where your work can make a real impact.
                        </p>

                        <p>
                            If you’re excited about media, innovation, and delivering real value
                            to readers, we’d love to hear from you.
                        </p>

                    </div>

                    {/* Job Sections */}
                    <div className="grid md:grid-cols-3 gap-6 mt-12">

                        <div className="p-6 bg-white rounded-2xl shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">📝 Journalist</h3>
                            <p className="text-sm text-gray-600">
                                Research, write, and report impactful stories across various categories.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-2xl shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">💻 Frontend Developer</h3>
                            <p className="text-sm text-gray-600">
                                Build modern, responsive interfaces for our digital news platform.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-2xl shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">🎨 UI/UX Designer</h3>
                            <p className="text-sm text-gray-600">
                                Design clean and engaging user experiences for our readers.
                            </p>
                        </div>

                    </div>

                    {/* CTA Section */}
                    <div className="mt-12 text-center">
                        <p className="text-gray-700 mb-4">
                            Interested in joining us?
                        </p>

                        <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition">
                            Apply Now
                        </button>
                    </div>

                    {/* Footer */}
                    <div className="mt-16 text-center text-gray-400 text-sm">
                        © {new Date().getFullYear()} The Dragon News. All rights reserved.
                    </div>

                </div>
            </div>
    );
};

export default CareerPage;