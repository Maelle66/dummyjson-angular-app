import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommentsResponse } from '../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private apiUrl = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  getCommentsByPostId(postId: number): Observable<CommentsResponse> {
    return this.http.get<CommentsResponse>(`${this.apiUrl}/comments/post/${postId}`);
  }
}
