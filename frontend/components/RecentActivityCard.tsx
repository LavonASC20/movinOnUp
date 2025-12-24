"use client";
import { JSX } from 'react';
import Link from 'next/link';

export const RecentActivityCard = (): JSX.Element => {
    // function logic here to be used in the return component

    
    return(
        <div className="p-5 bg-white rounded-lg shadow-md h-60">
            <h3 className="text-lg font-semibold mb-3">🔔 Recent Student Activity</h3>
            <p className="text-gray-500">Natasha submitted homework.</p>
            <Link 
                href = '/tutor/hub'>
                <button className="mt-3 px-4 py-2 text-sm bg-yellow-500 text-white rounded-md hover:bg-yellow-600">
                    All Student Activity
                </button>
            </Link>
        </div>
    );
};