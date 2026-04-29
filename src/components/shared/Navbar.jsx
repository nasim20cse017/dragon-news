'use client'

import React, { use, useState } from 'react';
import userAvatar from '@/assets/user.png'
import Image from 'next/image';
import Link from 'next/link';
import Navlink from './Navlink';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {


    const { data: session, isPending, isLoading } = authClient.useSession()

    const user = session?.user;

    // console.log(user)

    return (
        <div className='flex justify-between items-center container mx-auto mt-8'>
            <div></div>
            <ul className='flex gap-4 justify-center items-center text-gray-700'>
                <li><Navlink href="/">Home</Navlink></li>
                <li><Navlink href="/about">About</Navlink></li>
                <li><Navlink href="/career">Career</Navlink></li>
            </ul>

            {isPending ? <span className="loading loading-spinner loading-sm text-black"></span> : user ? (<div className='flex justify-between items-center gap-4'>
                <h2 className='text-purple-500 font-bold'>Hello, {user.name}</h2>
                <Image src={user.image || userAvatar} alt='User Avatar' width={40} height={30}></Image>
                <button className='btn bg-black text-white' onClick={async () => {
                    await authClient.signOut();
                }}>Logout</button>
            </div>) : (<button className='btn bg-black text-white'><Link href={"/login"}>Login</Link></button>
            )}
        </div>
    );
};

export default Navbar;