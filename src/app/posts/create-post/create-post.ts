import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../post-service';
import { Post } from '../../post.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-post',
  imports: [FormsModule,CommonModule],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})
export class CreatePost {
  newPost:Post[]=[];
  content:string='';
  title:string='';

  constructor(private postService:PostService){
    // this.postService.getPost().subscribe((res)=>{
    //   console.log(res);
    //   this.newPost=res.post;
    // });
  }
onSavePost()
{
  // this.newPost=this.enteredInput;
  this.postService.createPosts(this.title,this.content)

}

}
