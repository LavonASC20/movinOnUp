'use client';

import { JSX, useState, useRef } from 'react';
import { Calendar, dayjsLocalizer, Views, View } from 'react-big-calendar';
import dayjs from 'dayjs';
import { X, Video, Clock, ExternalLink } from 'lucide-react';
import { eventList } from "@/test_data/eventTestData";
import 'react-big-calendar/lib/css/react-big-calendar.css';

const loc = dayjsLocalizer(dayjs);

interface CalendarEvent {
    id?: number;
    title: string;
    start: Date;
    end: Date;
    zoomLink?: string;
    description?: string;
    allDay: boolean;
}

// Type for our popup position
interface PopupPosition {
    x: number;
    y: number;
}

export const ScheduleGrid = (): JSX.Element => {
    const [view, setView] = useState<View>(Views.MONTH);
    const [date, setDate] = useState(new Date());
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
    const [popupPos, setPopupPos] = useState<PopupPosition | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Handle the click to capture coordinates
    const handleSelectEvent = (event: CalendarEvent, e: React.SyntheticEvent) => {
        // cast the SyntheticEvent type first to unknown and then MouseEvent 
        // if two types are too different, use unknown as an intermediate cast
        // MouseEvent, unlike SyntheticEvent, has clientX adn clientY props
        const mouseEvent = e as unknown as MouseEvent;
        
        // Get the bounding box of the calendar container to calculate relative offset
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            // Offset the popup slightly to the right and down from the cursor
            // use relative positions: client position (window) minus component position 
            setPopupPos({
                x: mouseEvent.clientX - rect.left + 10,
                y: mouseEvent.clientY - rect.top + 10
            });
        }
        setSelectedEvent(event);
    };

    return (
        <div 
            ref={containerRef} 
            style={{ height: '500px' }} 
            className="relative border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm"
        >
            <Calendar
                localizer={loc}
                events={eventList}
                startAccessor="start"
                endAccessor="end"
                view={view}
                date={date}
                onView={(newView) => setView(newView)}
                onNavigate={(newDate) => setDate(new Date(newDate))}
                onSelectEvent={handleSelectEvent}
            />

            {/* The Floating Popover */}
            {selectedEvent && popupPos && (
                <>
                    {/* Invisible overlay to close popup when clicking away */}
                    <div 
                        className="absolute inset-0 z-[40]" 
                        onClick={() => setSelectedEvent(null)} 
                    />
                    
                    <div 
                        className="absolute z-[50] w-64 bg-white rounded-xl shadow-xl border border-slate-200 animate-in fade-in zoom-in duration-150"
                        style={{ 
                            left: `${popupPos.x}px`, 
                            top: `${popupPos.y}px`,
                            // Prevents the popup from going off-screen to the right
                            transform: popupPos.x > 600 ? 'translateX(-100%)' : 'none' 
                        }}
                    >
                        
                        <div className="p-4">
                            { /* close popup when clicking the X icon */ }
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-slate-800 leading-tight">{selectedEvent.title}</h4>
                                <button onClick={() => setSelectedEvent(null)} className="text-slate-400 hover:text-slate-600">
                                    <X size={16} />
                                </button>
                            </div>

                            { /* time display */ }
                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                                <Clock size={14} />
                                <span>{dayjs(selectedEvent.start).format('h:mm A')} - {dayjs(selectedEvent.end).format('h:mm A')}</span>
                            </div>

                            { /* Event description */ }
                            {selectedEvent.description && (
                                <p className="text-xs text-slate-600 mb-4 line-clamp-3">
                                    {selectedEvent.description}
                                </p>
                            )}

                            { /* Event Zoom link, MUST require either link validation or a 
                                safe link insertion scheme to prevent malicious activity */ }
                            {selectedEvent.zoomLink ? (
                                <a 
                                // target="_blank" to open in new window/tab
                                // referrerPolicy="no-referrer" to not track prev window state/user privacy assurance
                                    href={selectedEvent.zoomLink} 
                                    target="_blank" 
                                    referrerPolicy="no-referrer"
                                    className="flex items-center justify-center gap-2 bg-slate-900 text-white text-xs font-bold py-2 px-3 rounded-lg hover:bg-slate-800 transition-colors"
                                >
                                    <Video size={14} />
                                    Join Meeting
                                    <ExternalLink size={12} />
                                </a>
                            ) : (
                                <span className="text-[10px] text-slate-400 italic text-center block">No meeting link available</span>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};