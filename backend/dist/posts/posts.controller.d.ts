import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    create(createPostDto: CreatePostDto, req: any): Promise<import("./post.entity").Post>;
    findAll(category?: string, page?: number, limit?: number): Promise<{
        posts: import("./post.entity").Post[];
        total: number;
    }>;
    findOne(id: number): Promise<import("./post.entity").Post>;
    update(id: number, updatePostDto: UpdatePostDto, req: any): Promise<import("./post.entity").Post>;
    remove(id: number, req: any): Promise<void>;
    likePost(id: number): Promise<import("./post.entity").Post>;
    reportPost(id: number): Promise<import("./post.entity").Post>;
}
