import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post, PostsResponse } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiUrl = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  getAllPosts(): Observable<PostsResponse> {
    return this.http.get<PostsResponse>(`${this.apiUrl}/posts`);
  }

  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/posts/${id}`);
  }

  getPostsByUserId(userId: number): Observable<PostsResponse> {
    return this.http.get<PostsResponse>(`${this.apiUrl}/posts/user/${userId}`);
  }
}
