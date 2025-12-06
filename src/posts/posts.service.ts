import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { Post } from './post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(): Promise<Post[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data.map(this.mapToPost);
  }

  async findOne(id: number): Promise<Post> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return this.mapToPost(data);
  }

  async create(createPostDto: CreatePostDto): Promise<Post> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .insert({
        title: createPostDto.title,
        content: createPostDto.content,
        author: createPostDto.author,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return this.mapToPost(data);
  }

  async update(id: number, updatePostDto: UpdatePostDto): Promise<Post> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .update({
        ...updatePostDto,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return this.mapToPost(data);
  }

  async delete(id: number): Promise<{ message: string }> {
    const { error } = await this.supabaseService
      .getClient()
      .from('posts')
      .delete()
      .eq('id', id);

    if (error) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return { message: `Post with ID ${id} has been deleted` };
  }

  private mapToPost(data: any): Post {
    return {
      id: data.id,
      title: data.title,
      content: data.content,
      author: data.author,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }
}
