import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2, CiStar } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

const NewsCard = ({ n }) => {
    return (
        <div className="card bg-base-100 shadow-sm">
            <div className="card-body">
                <div className='flex justify-between items-center bg-red-50 p-4 mb-6'>
                    <div className='flex gap-3  items-center'>
                        <Image src={n.author?.img} alt={n.author?.name} width={40} height={40} className='rounded-full'></Image>
                        <div>
                            <h2 className='font-semibold'>{n.author?.name}</h2>
                            <h2 className='text-xs'>{n.author?.published_date}</h2>
                        </div>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <CiShare2 className='text-xl'></CiShare2>
                        <CiBookmark className='text-xl'></CiBookmark>
                    </div>
                </div>
                <h2 className="card-title">{n.title}</h2>
                <figure>
                <Image src={n.image_url} alt={n.title} width={600} height={400} className='w-full'></Image>
            </figure>

            <p className='line-clamp-2'>{n.details}</p>
            <div className='flex items-center justify-between gap-2'>
                <div className='flex items-center gap-4 '>
                    <h2 className='flex items-center gap-2'><IoIosStar className='text-lg text-yellow-500'></IoIosStar> {n.rating.number}</h2>
                    <h2 className='flex items-center gap-2'><FaEye></FaEye> {n.total_view}</h2>
                </div>
                <Link href={`/news/${n._id}`}><button className='btn'>See Details</button></Link>
            </div>
            </div>
            
        </div>
    );
};

export default NewsCard;