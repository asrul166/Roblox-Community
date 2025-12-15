import { CommentsService } from './comments.service';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    create(postId: string, content: string, req: any): any;
    findByPost(postId: string): any;
    update(id: string, content: string, req: any): any;
    remove(id: string, req: any): any;
    like(id: string): any;
}
