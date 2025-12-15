import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './post.entity.js';
import { User } from '../users/user.entity';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
    constructor(
        @InjectRepository(Post)
        private postsRepository: Repository<Post>,
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) {}

    async create(createPostDto: CreatePostDto, userId: number): Promise<Post> {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user) {
        throw new NotFoundException('User not found');
        }

        const post = this.postsRepository.create({
        ...createPostDto,
        author: user,
        });

        return this.postsRepository.save(post);
    }

    async findAll(category?: string, page: number = 1, limit: number = 10): Promise<{ posts: Post[]; total: number }> {
        const query = this.postsRepository
        .createQueryBuilder('post')
        .leftJoinAndSelect('post.author', 'author')
        .leftJoinAndSelect('post.comments', 'comments')
        .orderBy('post.createdAt', 'DESC');

        if (category) {
        query.where('post.category = :category', { category });
        }

        const [posts, total] = await query
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();

        return { posts, total };
    }

    async findOne(id: number): Promise<Post> {
        const post = await this.postsRepository.findOne({
        where: { id },
        relations: ['author', 'comments', 'comments.author'],
        });

        if (!post) {
        throw new NotFoundException('Post not found');
        }

        return post;
    }

    async update(id: number, updatePostDto: UpdatePostDto, userId: number): Promise<Post> {
        const post = await this.findOne(id);

        if (post.author.id !== userId) {
        throw new ForbiddenException('You can only update your own posts');
        }

        Object.assign(post, updatePostDto);
        return this.postsRepository.save(post);
    }

    async remove(id: number, userId: number): Promise<void> {
        const post = await this.findOne(id);

        if (post.author.id !== userId) {
        throw new ForbiddenException('You can only delete your own posts');
        }

        await this.postsRepository.remove(post);
    }

    async likePost(id: number): Promise<Post> {
        const post = await this.findOne(id);
        post.likes += 1;
        return this.postsRepository.save(post);
    }

    async reportPost(id: number): Promise<Post> {
        const post = await this.findOne(id);
        post.reports += 1;
        return this.postsRepository.save(post);
    }
}
