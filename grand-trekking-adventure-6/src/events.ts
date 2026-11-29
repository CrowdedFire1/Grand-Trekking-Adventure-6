
import drivingCarefully from './images/driving_carefully.png';
import drivingDangerously from './images/driving_dangerously.png';
import car from './images/car.jpg';
import crashedCar from './images/crashedcar.jpg';
import field_day from './images/field_day.png';
import field_day_tent from './images/field_day_tent.png';
import field_day_bad_tent from './images/field_day_bad_tent.png';
import field_day_tent_claude from './images/field_day_tent_claude.png';
<<<<<<< HEAD
import engine from './sounds/engine.mp3';
import crash from './sounds/crash.mp3';
import drivingCarefullySound from './sounds/edited/driving_carefully.mp3';
import drivingDangerouslySound from './sounds/edited/driving_dangerously.mp3';
=======
import field_night_tent from './images/field_night_tent.png';
>>>>>>> b1d02a65dec0d708161637b6441e3d2c3f34f939


export interface Event {
    title: string;
    id: number;
    subevents: SubEvent[];
}

export interface SubEvent {
    id: number;
    description: string;
    image: string;
    sounds: string[];
    choices: Option[];
}

interface Option {
    text: string;
    goesTo: number;
    sanityChange: number;
    batteryChange: number;
}

export function isSubEvent(
    event: Event | SubEvent
): event is SubEvent {
    return 'image' in event && 'choices' in event;
}

// const events: Event[] =[
//     {
//         title: '',
//         id: ,
//         subevents:[{
//             id: ,
//             description: '',
//             image: ,
//             choices [
//                 { 
//                     text: '',
//                     goesTo: ,
//                     sanityChange: ,
//                     BatteryChange: ,
//                 },
//             ]
//         }]
//     }
// ]

const events: Event[] = [
    {
        title: 'Driving to the campsite',
        id: 0,
        subevents :[{
            id: 0,
            description: "You're on your way to the campsite in your BRAND NEW nissan micra. You should probably drive safely, but the urge to text and drive is strong...",
            image: car,
            sounds: [engine],
            choices: [
                {
                    text: 'drive carefully',
                    goesTo: 1,
                    sanityChange: -30,
                    batteryChange: 0
                },
                {
                    text: 'drive dangerously',
                    goesTo: 2,
                    sanityChange: 0,
                    batteryChange: -30
                }
            ]
        },
        {
            id: 1,
            description: 'Somehow you overcome the urge to doomscroll and drive carefully to your destination',
            image: drivingCarefully,
            sounds: [],
            choices: [
                {
                    text: 'Arrive at campsite',
                    goesTo: 3,
                    sanityChange: -30,
                    batteryChange: 0
                },
            ]
        },
        {
            id: 2,
            description: "You text and watch reels while you drive, driving shouldn't be an excuse to miss out on quality doomscrolling time!",
            image: drivingDangerously,
            sounds: [],
            choices: [
                {
                    text: 'Arrive at campsite',
                    goesTo: 4,
                    sanityChange: 0,
                    batteryChange: -30
                }
            ]
        },
        {
            id: 3,
            description: 'You arrive at the campsite unscathed, but bored (-sanity)',
            image: car,
            sounds: [],
            choices: [
                {
                    text: 'Next event',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0
                },
            ]
        },
        {
            id: 4,
            description: 'You parked your car in a ditch, those were some good reels! (-battery)',
            image: crashedCar,
            sounds: [],
            choices: [
                {
                    text: 'Next event',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0
                },
            ]
        }],
    },{
        title: 'Pitching a tent',
        id: 1,
        subevents:[{
            id: 0,
            description: 'You attempt to pitch your tent but the instruction manual is missing! what do you do?',
            image: field_day,
            sounds: [],
            choices: [
                { 
                    text: 'Use the mighty power of your brain to overcome the problem',
                    goesTo: 1,
                    sanityChange: -20,
                    batteryChange: 0,
                },
                { 
                    text: 'Ask ChatGPT',
                    goesTo: 2,
                    sanityChange: 0,
                    batteryChange: -20,
                },
                { 
                    text: 'Ask claude',
                    goesTo: 3,
                    sanityChange: 0,
                    batteryChange: 0,
                },
            ]
        },
        {
            id: 1,
            description: 'You use your brain and manage to put the tent together successfully... you are stupid... your brain hurts... (-sanity)',
            image: field_day_tent,
            sounds: [],
            choices: [
                { 
                    text: 'Next event',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0,
                },
            ]
        },
         {
            id: 2,
            description: 'You use your phone to ask chatGPT for help with pitching your tent, looking good! (-battery)',
            image: field_day_bad_tent,
            sounds: [],
            choices: [
                { 
                    text: 'Next event',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: -20,
                },
            ]
        },
         {
            id: 1,
            description: 'You ask your buddy claude for some help, what a swell guy!',
            image: field_day_tent_claude,
            sounds: [],
            choices: [
                { 
                    text: 'Next event',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0,
                },
            ]
        }
    
        ],
    },
    {
        title: 'Sounds in the night',
        id: 2,
        subevents:[{
            id: 0,
            description: 'As you try to sleep you hear strange sounds from a nearby campervan...',
            image: field_night_tent,
            choices: [
                { 
                    text: 'Ask them to be quiet',
                    goesTo: 1,
                    sanityChange: -20,
                    batteryChange: 0,
                },
                { 
                    text: 'Put your headphones on and try to ignore them',
                    goesTo: 2,
                    sanityChange: 0,
                    batteryChange: -20,
                },
                
            ]
        }, {
            id: 1,
            description: 'You go and confront the noisy neighbours... as they open the door you witness such horrible things (-sanity)',
            image: field_night_tent,
            choices: [
                { 
                    text: 'next event',
                    goesTo: -1,
                    sanityChange: -20,
                    batteryChange: 0,
                },
                
            ]
        }, {
    id: 0,
            description: 'You put on your headphones and try to sleep (-battery)',
            image: field_night_tent,
            choices: [
                { 
                    text: 'next event',
                    goesTo: -1,
                    sanityChange: -20,
                    batteryChange: 0,
                },

                
            ]
        }]
    }
];

export function lookUpEvent(eventId: number): Event | null {
    return events.find(event => event.id === eventId) ?? null;
}

// Find a subevent by its ID within an event
export function lookUpSubEvent(
    eventId: number,
    subEventId: number
): SubEvent | null {
    const event = lookUpEvent(eventId);

    if (!event) return null;

    return event.subevents.find(
        subEvent => subEvent.id === subEventId
    ) ?? null;
}

export function getInitialSubEvent(eventId: number): SubEvent | null {
    const event = lookUpEvent(eventId);

    return event?.subevents[0] ?? null;
}

export function findKeyPressed(key: string) {
    switch (key) {
        case 'Digit1':
            return 0;
        case 'Digit2':
            return 1;
        case 'Digit3':
            return 2;
        case 'Digit4':
            return 3;
        default:
            return undefined;
    }
}

export function findNextEvent(
    eventId: number,
    currentSubEventId: number,
    choiceIndex: number
): SubEvent | null | undefined {
    const currentSubEvent = lookUpSubEvent(
        eventId,
        currentSubEventId
    );

    if (!currentSubEvent) return null;

    const choice = currentSubEvent.choices[choiceIndex];

    if (!choice) return null;
    if (choice.goesTo === -1) return undefined;

    return lookUpSubEvent(eventId, choice.goesTo);
}