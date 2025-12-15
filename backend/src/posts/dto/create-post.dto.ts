import { IsString, IsNotEmpty, IsOptional, IsEnum, Length } from 'class-validator';
import { PostCategory } from '../post.entity';

export class CreatePostDto {
    @IsString()
    @IsNotEmpty()
    @Length(5, 200)
    title: string;

    @IsString()
    @IsNotEmpty()
    @Length(10, 5000)
    content: string;

    @IsOptional()
    @IsEnum(PostCategory)
    category?: PostCategory;
}
