'use client'

import Image from 'next/image';
import React from 'react';
import { FaFacebookF, FaGithub, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiFacebook } from 'react-icons/fi';
import SwimImg from '@/assets/swimming.png'
import Class from '@/assets/class.png'
import PlayGround from '@/assets/playground.png'
import { authClient } from '@/lib/auth-client';

const RightSideBar = () => {

    

    const googlesignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });

        
    };
    const githubSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        });

        
    };

    



    return (
        <div>
            <h2 className="text-lg font-bold mb-4">Login With</h2>
            <div className='flex flex-col gap-3'>
                <button className='btn btn-outline text-blue-500' onClick={() => { googlesignIn() }}><FaGoogle></FaGoogle>Login with google</button>
                <button className='btn btn-outline text-green-' onClick={githubSignIn}><FaGithub></FaGithub>Login with github</button>
            </div>
            <div className=''>
                <h2 className="text-lg font-bold my-4">Finds Us On</h2>

                <h2 className='border-1 rounded-t-sm p-4 border-gray-100 flex gap-2 items-center text-gray-500'><div className="p-1 rounded-full bg-gray-100 text-blue-700"><FaFacebookF size={18} /></div> Facebook</h2>

                <h2 className='border-x-1 p-4 border-gray-100 flex gap-2 items-center text-gray-500'><div className="p-1 rounded-full bg-gray-100 text-blue-400"><FaTwitter size={18} /></div> Facebook</h2>

                <h2 className='border-1 rounded-b-sm border-gray-100 p-4 flex gap-2 items-center text-gray-500'><div className="p-1 rounded-full bg-gray-100 text-red-400"><FaInstagram size={18} /></div> Facebook</h2>
            </div>

            <div className='bg-gray-100  my-4 space-y-4'>
                <h2 className="text-lg font-bold p-4">Q-Zone</h2>
                <Image src={SwimImg} alt='Swimming' width={300} height={200}></Image>
                <Image src={Class} alt='Class' width={300} height={200}></Image>
                <Image src={PlayGround} alt='PlayGround' width={300} height={200}></Image>
            </div>

            <div className='bg-black my-4'>

            </div>
        </div>

    );
};

export default RightSideBar;