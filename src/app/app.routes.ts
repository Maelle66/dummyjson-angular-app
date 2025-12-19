import { Routes } from '@angular/router';
import { UserListComponent } from './features/users/pages/user-list/user-list.component';
import { UserDetailComponent } from './features/users/pages/user-detail/user-detail.component';
import { PostListComponent } from './features/posts/pages/post-list/post-list.component';
import { PostDetailComponent } from './features/posts/pages/post-detail/post-detail.component';

export const routes: Routes = [
  { path: '', component: UserListComponent },
  { path: 'users/:id', component: UserDetailComponent },
  { path: 'posts', component: PostListComponent },
  { path: 'posts/:id', component: PostDetailComponent },
  { path: '**', redirectTo: '' }
];
