const blogPosts=[
{title:"Πώς να Ξεκινήσεις Προπόνηση Σωστά",link:"#"},
{title:"Δύναμη vs Υπερτροφία",link:"#"},
{title:"Τα Βασικά της Πυγμαχίας",link:"#"}
];

const list=document.getElementById("blog-list");
if(list){
blogPosts.forEach(post=>{
const li=document.createElement("li");
li.innerHTML=`<a href="${post.link}">${post.title}</a>`;
list.appendChild(li);
});
}
