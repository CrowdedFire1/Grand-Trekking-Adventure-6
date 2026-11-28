
export interface Event {
    title: string;
    id: SubEventId;
    subevents: SubEvent[];
}

export interface SubEvent {
    id: SubEventId;
    description: string;
    image: string;
    choices: Option[];
}

interface SubEventId {
    id: string;
}

interface Option {
    text: string;
    goesTo: SubEventId;
}

const events: SubEvent[] = [];
//load events  

export function lookUpEvent(eventId: SubEventId): SubEvent | null {
    for (const event of events) {
        if (event.id === eventId) {
            return event;
        }
    }
    return null;
}

export function findKeyPressed(key: string) {
    switch (key) {
        case 'Digit1':
            return 1;
        case 'Digit2':
            return 2;
        case 'Digit3':
            return 3;
        case 'Digit4':
            return 4;
    }
}

export function findNextEvent(currentEventId: SubEventId, choiceIndex: number | undefined): SubEvent | null {
    if (choiceIndex === null || choiceIndex === undefined) {
        return null;
    }
    const event = lookUpEvent(currentEventId);
    if (event) {
        const nextId = event.choices[choiceIndex].goesTo;
        return lookUpEvent(nextId);
    }
    return null;
}