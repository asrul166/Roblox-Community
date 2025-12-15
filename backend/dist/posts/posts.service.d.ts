import { Repository } from 'typeorm';
import { Post } from './post.entity.js';
import { User } from '../users/user.entity';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsService {
    private postsRepository;
    private usersRepository;
    constructor(postsRepository: Repository<Post>, usersRepository: Repository<User>);
    create(createPostDto: CreatePostDto, userId: number): Promise<Post>;
    findAll(category?: string, page?: number, limit?: number): Promise<{
        posts: Post[];
        total: number;
    }>;
    findOne(id: number): Promise<Post>;
    update(id: number, updatePostDto: UpdatePostDto, userId: number): Promise<Post>;
    remove(id: number, userId: number): Promise<void>;
    likePost(id: number): Promise<Post>;
    reportPost(id: number): Promise<Post>;
}
