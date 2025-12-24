/* 
    template for events (streamed from the appropriate db):  
    event =  {
        id?: int,
        title: string,
        start: Date,
        end: Date,
        zoomLink?: string,
        description?: string,
        allDay: boolean,
        } 
*/

/* 
    template for Date object: 
    const myDate = new Date(YYYY, MM, DD, HH, MM, SS) where MM (month) is zero-indexed
*/

export const eventList = [
    {
        id: 0,
        title: "Algebra 2",
        start: new Date(2025, 11, 12, 4, 0, 0),
        end: new Date(2025, 11, 12, 5, 0, 0),
        zoomLink: "https://us06web.zoom.us/j/6219028736",
        description: "With Lavon",
        allDay: false,
    },
    {
        id: 1,
        title: "Intro to Psych",
        start: new Date(2025, 11, 12, 5, 30, 0),
        end: new Date(2025, 11, 12, 6, 30, 0),
        description: "With Maame",
        allDay: false,
    },
    {
        id: 2,
        title: "CAD Design",
        start: new Date(2025, 11, 13, 12, 30, 0),
        end: new Date(2025, 11, 13, 1, 30, 0),
        description: "With Hannah",
        allDay: false,
    },
    {
        id: 3,
        title: "Essay Writing 101",
        start: new Date(2025, 11, 13, 5, 30, 0),
        end: new Date(2025, 11, 13, 6, 30, 0),
        description: "With Bari",
        allDay: false,
    },
]