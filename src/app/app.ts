import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CreatePost } from "./posts/create-post/create-post";
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { PostList } from './posts/post-list/post-list';
// import {
//   MatInputModule,
//   MatCardModule,
//   MatButtonModule,
//   MatToolbarModule,
//   MatExpansionModule
// } from "@angular/material";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CreatePost,FormsModule,PostList,
    //     MatInputModule,
    // MatCardModule,
    // MatButtonModule,
    // MatToolbarModule,
    // MatExpansionModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('full-stack-demo');
}
