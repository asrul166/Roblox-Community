import { User } from '../users/user.entity';
import { Comment } from '../comments/comment.entity';
export declare enum PostCategory {
    GENERAL = "general",
    GAME_DEV = "game_dev",
    EVENTS = "events"
}
export declare class Post {
    id: number;
    title: string;
    content: string;
    category: PostCategory;
    likes: number;
    reports: number;
    author: User;
    comments: Comment[];
    createdAt: Date;
    updatedAt: Date;
}
