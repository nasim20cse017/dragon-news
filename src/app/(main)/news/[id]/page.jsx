import EditorsInsight from '@/components/shared/HomePage/NewsSection/EditorInsights';
import RightSideBar from '@/components/shared/HomePage/NewsSection/RightSideBar';
import { getDetailsNewsById } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BsArrowLeft } from 'react-icons/bs';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

export const generateMetadata = async ({params}) => {
        const { id } = await params;
            const n = await getDetailsNewsById(id);
        return {
            title : n.title,
            description : n.description  
        }


}

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params;
    const n = await getDetailsNewsById(id);

    return (
        <div className="ml-15 max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-4 gap-6">

            {/* LEFT CONTENT */}
            <div className="lg:col-span-3">

                {/* Main Card */}
                <div className="bg-white rounded-lg shadow border">

                    {/* Image */}
                    <div className="p-4">
                        <Image
                            src={n.image_url}
                            alt={n.title}
                            width={800}
                            height={500}
                            className="w-full rounded-md object-cover"
                        />
                    </div>

                    {/* Content */}
                    <div className="px-6 pb-6">

                        {/* Title */}
                        <h1 className="text-2xl md:text-3xl font-bold mb-4">
                            {n.title}
                        </h1>

                        {/* Author + Actions */}
                        <div className="flex justify-between items-center border-b pb-4 mb-4">

                            <div className="flex items-center gap-3">
                                <Image
                                    src={n.author?.img}
                                    alt={n.author?.name}
                                    width={45}
                                    height={45}
                                    className="rounded-full"
                                />
                                <div>
                                    <p className="font-semibold text-sm">
                                        {n.author?.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {n.author?.published_date}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3 text-xl text-gray-500">
                                <CiShare2 className="cursor-pointer hover:text-black" />
                                <CiBookmark className="cursor-pointer hover:text-black" />
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed mb-6">
                            {n.details}
                        </p>

                        {/* Footer */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

                            {/* Rating + Views */}
                            <div className="flex items-center gap-5 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                    <IoIosStar className="text-yellow-500 text-lg" />
                                    {n.rating.number}
                                </span>
                                <span className="flex items-center gap-1">
                                    <FaEye />
                                    {n.total_view}
                                </span>
                            </div>

                            {/* Back Button */}
                            <Link href={`/category/${n.category_id}`}>
                                <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm">
                                    <BsArrowLeft />
                                    All news in this category
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="lg:col-span-1">
                <RightSideBar />
            </div>
            <div className='col-span-3'>
                            <EditorsInsight></EditorsInsight>

            </div>
        </div>
        
    );
};

export default NewsDetailsPage;