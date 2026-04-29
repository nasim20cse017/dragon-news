import LeftSideBar from '@/components/shared/HomePage/NewsSection/LeftSideBar';
import NewsCard from '@/components/shared/HomePage/NewsSection/NewsCard';
import RightSideBar from '@/components/shared/HomePage/NewsSection/RightSideBar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import Link from 'next/link';
import React from 'react';




const CategoryNewsPage = async ({ params }) => {

    const { id } = await params;
    // console.log('params', id);

    const categories = await getCategories();
    // const news_categories = categories?.news_category || [];

    // console.log('news', categories)

    const news = await getNewsByCategoryId(id);
    // console.log('news', news)



    return (
        <div className="container mx-auto grid grid-cols-12 gap-4 my-[60px]">
            <div className="col-span-3">

                <LeftSideBar categories={categories} activeId={id}></LeftSideBar>

            </div>
            <div className="font-bol col-span-6">
                <h2 className='text-lg font-bold'>News by Category</h2>
                <div className="space-y-4 mt-6">
                    {
                        news.length > 0 ? news.map(n => {
                            return <NewsCard key={n._id} n={n}></NewsCard>
                        }) : <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
                            <h1 className="text-5xl font-bold text-red-500">
                                News Not Found
                            </h1>

                            <p className="mt-4 text-gray-600">
                                Sorry, the news article you’re looking for doesn’t exist or has been removed.
                            </p>

                            <Link
                                href={`/category/01`}
                                className="mt-6 px-5 py-2 bg-black text-white rounded-md hover:bg-gray-800"
                            >
                                Back to Home
                            </Link>
                        </div>
                    }
                </div>
            </div>
            <div className=" col-span-3">
                <RightSideBar></RightSideBar>
            </div>
        </div>
    );
};

export default CategoryNewsPage;