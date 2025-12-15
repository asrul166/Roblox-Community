import { User } from '../users/user.entity';
export declare enum EventType {
    GAME_EVENT = "game_event",
    COMMUNITY_MEETUP = "community_meetup",
    TOURNAMENT = "tournament",
    WORKSHOP = "workshop"
}
export declare class Event {
    id: number;
    title: string;
    description: string;
    type: EventType;
    startDate: Date;
    endDate: Date;
    location: string;
    maxParticipants: number;
    creator: User;
    participants: User[];
    createdAt: Date;
    updatedAt: Date;
}
