"use client";
import { JSX } from 'react';
import Link from 'next/link';

export const MatchQueueCard = (): JSX.Element => {
    // function logic here to be used in the return component

    
    return (
        <div className="p-5 bg-yellow-50 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-3 text-yellow-800">✨ New Match Opportunities</h3>
            <p className="text-2xl font-bold text-yellow-700">5 Students Waiting</p>
            <Link 
                href = '/tutor/hub'>
                <button className="mt-3 px-4 py-2 text-sm bg-yellow-500 text-white rounded-md hover:bg-yellow-600">
                    Go to Tutor Hub
                </button>
            </Link>
        </div>);
};