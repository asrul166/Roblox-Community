import { User } from '../users/user.entity';
import { Post } from '../posts/post.entity';
export declare class Comment {
    id: number;
    content: string;
    likes: number;
    author: User;
    post: Post;
    createdAt: Date;
    updatedAt: Date;
}
