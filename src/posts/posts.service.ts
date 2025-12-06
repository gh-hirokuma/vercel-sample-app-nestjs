import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  private posts: Post[] = [
    {
      id: 1,
      title: 'はじめての投稿',
      content: 'NestJSでAPIを作成しました！',
      author: 'Admin',
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: 2,
      title: 'Vercelへのデプロイ',
      content: 'NestJSアプリをVercelにデプロイする方法を学びました。',
      author: 'Developer',
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date('2024-01-02'),
    },
  ];

  private nextId = 3;

  findAll(): Post[] {
    return this.posts;
  }

  findOne(id: number): Post {
    const post = this.posts.find((p) => p.id === id);
    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    return post;
  }

  create(createPostDto: CreatePostDto): Post {
    const now = new Date();
    const newPost: Post = {
      id: this.nextId++,
      ...createPostDto,
      createdAt: now,
      updatedAt: now,
    };
    this.posts.push(newPost);
    return newPost;
  }

  update(id: number, updatePostDto: UpdatePostDto): Post {
    const postIndex = this.posts.findIndex((p) => p.id === id);
    if (postIndex === -1) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    const updatedPost: Post = {
      ...this.posts[postIndex],
      ...updatePostDto,
      updatedAt: new Date(),
    };
    this.posts[postIndex] = updatedPost;
    return updatedPost;
  }

  delete(id: number): { message: string } {
    const postIndex = this.posts.findIndex((p) => p.id === id);
    if (postIndex === -1) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    this.posts.splice(postIndex, 1);
    return { message: `Post with ID ${id} has been deleted` };
  }
}
