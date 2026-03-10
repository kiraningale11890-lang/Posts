import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from './post.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  username:string="";
  clusterpass="FgMs7Z5fywwIGnk7";
  userpass="FwxEtojNaCU3HDGm";
  private postData:Post[]=[];
  constructor(private http:HttpClient)
  {

  }
  getPost()
  {
    this.http.get< {message:string,post:Post[]}>('http://localhost:3000/api/post')
    .pipe(map((postData)=>{
      return postData.post.map(post=>{
       return {
          title:post.title,
          content:post.content,
          id:post._id
        }
      })
    }))

  }
  createPosts(title:string,content:string){
    const post={id:"",title:title,content:content};
    this.http.post< {message:string,postId:string} >('http://localhost:3000/api/post',post)
    .subscribe(resData =>
    {
      const id=resData.postId;
      post.id=id;
      // this.createPosts.push(post);
      // this.postsUpdated.next([...posts]);
    console.log(resData)
    }
    )
  }
}
