import { PostCategory } from '../post.entity';
export declare class CreatePostDto {
    title: string;
    content: string;
    category?: PostCategory;
}
