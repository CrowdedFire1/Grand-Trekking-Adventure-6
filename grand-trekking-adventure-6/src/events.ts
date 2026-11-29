
import drivingCarefully from './images/driving_carefully.png';
import drivingDangerously from './images/driving_dangerously.png';
import car from './images/car.jpg';
import crashedCar from './images/crashedcar.jpg';

export interface Event {
    title: string;
    id: number;
    subevents: SubEvent[];
}

export interface SubEvent {
    id: number;
    description: string;
    image: string;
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
        title: 'Driving Event',
        id: 0,
        subevents :[{
            id: 0,
            description: 'Safe Drive',
            image: car,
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
            description: 'Drive carefully',
            image: drivingCarefully,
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
            description: 'Drive dangerous',
            image: drivingDangerously,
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
            description: 'Arrive at campsite',
            image: car,
            choices: [
                {
                    text: 'You parked your car safely',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0
                },
            ]
        },
        {
            id: 4,
            description: 'You parked your car in a ditch',
            image: crashedCar,
            choices: [
                {
                    text: '',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0
                },
            ]
        }
    ]
    },
    {
        title: 'Campsite event',
        id: 1,
        subevents :[{
            id: 0,
            description: 'Campsite',
            image: car,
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
            description: 'Drive carefully',
            image: drivingCarefully,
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
            description: 'Drive dangerous',
            image: drivingDangerously,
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
            description: 'Arrive at campsite',
            image: car,
            choices: [
                {
                    text: 'You parked your car safely',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0
                },
            ]
        },
        {
            id: 4,
            description: 'You parked your car in a ditch',
            image: crashedCar,
            choices: [
                {
                    text: '',
                    goesTo: -1,
                    sanityChange: 0,
                    batteryChange: 0
                },
            ]
        }
    ]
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