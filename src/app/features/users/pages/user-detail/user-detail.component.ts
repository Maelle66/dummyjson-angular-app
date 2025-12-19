import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { PostService } from '../../../../core/services/post.service';
import { User } from '../../../../core/models/user.model';
import { Post } from '../../../../core/models/post.model';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnInit {
  user: User | null = null;
  posts: Post[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    const userId = Number(this.route.snapshot.paramMap.get('id'));

    this.userService.getUserById(userId).subscribe({
      next: (user) => {
        this.user = user;
        this.loadUserPosts(userId);
      },
      error: (error) => console.error('Erreur:', error)
    });
  }

  loadUserPosts(userId: number): void {
    this.postService.getPostsByUserId(userId).subscribe({
      next: (response) => {
        this.posts = response.posts;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading = false;
      }
    });
  }
}
