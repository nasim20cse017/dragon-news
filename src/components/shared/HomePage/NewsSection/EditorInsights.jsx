import Image from 'next/image';
import React from 'react';
import { FaRegCalendarAlt } from 'react-icons/fa';

const editorsData = [
    {
        id: 1,
        title: "21 The Most Stylish Wedding Guest Dresses For Spring",
        date: "Jan 4, 2022",
        img: "https://i.ibb.co/5Y3hF6G/fashion1.jpg",
    },
    {
        id: 2,
        title: "21 The Most Stylish Wedding Guest Dresses For Spring",
        date: "Jan 4, 2022",
        img: "https://i.ibb.co/3pPYd14/fashion2.jpg",
    },
    {
        id: 3,
        title: "21 The Most Stylish Wedding Guest Dresses For Spring",
        date: "Jan 4, 2022",
        img: "https://i.ibb.co/0jqHpnp/fashion3.jpg",
    },
];

const EditorsInsight = () => {
    return (
        <div className="mt-10">
            {/* Title */}
            <h2 className="text-xl font-bold mb-6">Editors Insight</h2>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {editorsData.map((item) => (
                    <div key={item.id} className="space-y-3">

                        {/* Image */}
                        <div className="w-full h-[180px] bg-gray-200 rounded-md overflow-hidden">
                            <Image
                                src={item.img}
                                alt={item.title}
                                width={400}
                                height={200}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Title */}
                        <h3 className="font-semibold text-gray-800 leading-snug">
                            {item.title}
                        </h3>

                        {/* Date */}
                        <p className="flex items-center gap-2 text-sm text-gray-500">
                            <FaRegCalendarAlt />
                            {item.date}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EditorsInsight;