import React from 'react';
import Marquee from 'react-fast-marquee';


const breakingNews = [
  {
    id: 1,
    title: "Breaking News: Global Markets React to Unexpected Economic Shift\t\t"
  },
  {
    id: 2,
    title: "Breaking News: Major Tech Company Announces Revolutionary AI Update\t\t"
  },
  {
    id: 3,
    title: "Breaking News: Severe Weather Alert Issued Across Coastal Regions\t\t"
  }
];
const BreakingNews = () => {
    return (
        <div className='flex justify-between items-center gap-4 py-4 px-2 bg-pink-50 container mx-auto'>
            <button className='btn bg-red-700 text-white text-center'>Latest News</button>
            <Marquee pauseOnHover={true} speed={100}>
               {
                breakingNews.map((news) => <span className="mr-12" key={news.id}>{news.title}</span>)
               }
            </Marquee>
        </div>
    );
};

export default BreakingNews;