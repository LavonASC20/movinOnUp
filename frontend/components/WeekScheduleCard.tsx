"use client";
import { JSX } from 'react';
import Link from 'next/link';

export const WeekScheduleCard = (): JSX.Element => {
    // function logic here to be used in the return component

    
    return(
        <div className="p-5 bg-white rounded-lg shadow-md h-60">
            <h3 className="text-lg font-semibold mb-3">📅 This Week&apos;s Schedule</h3>
            <p className="text-gray-500">2 sessions booked.</p>
            {/* List items will go here */}
            <Link
                href = "/tutor/schedule">
                <button className="mt-3 px-4 py-2 text-sm bg-yellow-500 text-white rounded-md hover:bg-yellow-600">
                    View Full Schedule
                </button>
            </Link>
        </div>
    );
};