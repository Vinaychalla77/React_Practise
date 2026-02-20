// fetch("https://jsonplaceholder.typicode.com/posts/2")
// .then(res=>res.json())
// .then(json=>console.log(json));

async function data(){
    let res=await fetch("https://jsonplaceholder.typicode.com/posts/2");
    let data=await res.json();
    console.log(data.title);
}
data();

