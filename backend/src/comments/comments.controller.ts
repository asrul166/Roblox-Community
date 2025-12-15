import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards, Request } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('comments')
@UseGuards(JwtAuthGuard)
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post(':postId')
  create(
    @Param('postId') postId: string,
    @Body('content') content: string,
    @Request() req,
  ) {
    return this.commentsService.create(content, +postId, req.user.userId);
  }

  @Get(':postId')
  findByPost(@Param('postId') postId: string) {
    return this.commentsService.findByPost(+postId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body('content') content: string,
    @Request() req,
  ) {
    return this.commentsService.update(+id, content, req.user.userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.commentsService.remove(+id, req.user.userId);
  }

  @Post(':id/like')
  like(@Param('id') id: string) {
    return this.commentsService.likeComment(+id);
  }
}
