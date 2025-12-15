"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const post_entity_js_1 = require("./post.entity.js");
const user_entity_1 = require("../users/user.entity");
let PostsService = class PostsService {
    constructor(postsRepository, usersRepository) {
        this.postsRepository = postsRepository;
        this.usersRepository = usersRepository;
    }
    async create(createPostDto, userId) {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const post = this.postsRepository.create({
            ...createPostDto,
            author: user,
        });
        return this.postsRepository.save(post);
    }
    async findAll(category, page = 1, limit = 10) {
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
    async findOne(id) {
        const post = await this.postsRepository.findOne({
            where: { id },
            relations: ['author', 'comments', 'comments.author'],
        });
        if (!post) {
            throw new common_1.NotFoundException('Post not found');
        }
        return post;
    }
    async update(id, updatePostDto, userId) {
        const post = await this.findOne(id);
        if (post.author.id !== userId) {
            throw new common_1.ForbiddenException('You can only update your own posts');
        }
        Object.assign(post, updatePostDto);
        return this.postsRepository.save(post);
    }
    async remove(id, userId) {
        const post = await this.findOne(id);
        if (post.author.id !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own posts');
        }
        await this.postsRepository.remove(post);
    }
    async likePost(id) {
        const post = await this.findOne(id);
        post.likes += 1;
        return this.postsRepository.save(post);
    }
    async reportPost(id) {
        const post = await this.findOne(id);
        post.reports += 1;
        return this.postsRepository.save(post);
    }
};
exports.PostsService = PostsService;
exports.PostsService = PostsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(post_entity_js_1.Post)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PostsService);
//# sourceMappingURL=posts.service.js.map