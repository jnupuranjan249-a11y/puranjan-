
function users(){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => userData(data));

    function userData(users){
        const ul = document.getElementById("users");
        for (let user of users){
            const li = document.createElement("li");
            li.innerText = `Email : ${user.email}
                            Name : ${user.name}`
            
            ul.appendChild(li);
            
        }
    }

}


function postMassage(){
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(data => posts(data));

    function posts(posts){
        let div = document.getElementById("posts");
        for(let post of posts){
            let child = document.createElement("div");
            child.innerHTML = `
            <h1>${post.title}</h1>
            <p>${post.body}</p>

            `
            div.appendChild(child);
        }
    }

}


function commentsText(comments){
   fetch("https://jsonplaceholder.typicode.com/comments")
   .then(res => res.json()) 
   .then(data => comments(data));

   function comments(comments){
    console.log(comments);
    let div = document.getElementById("comments");
      for (let comment of comments){
        let child = document.createElement("div");
        child.innerHTML = `
        <p>Email: ${comment.email}</P>
        
        `
        div.appendChild(child); 
      }

   }
}

