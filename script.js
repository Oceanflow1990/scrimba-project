import { webData } from "./data.js";

const content = document.getElementById("content");
const recentPosts = document.getElementById("recent-posts");
const recentPostsContainer = document.getElementById("recent-posts-container");

const html = webData
  .map(function (data) {
    return `
    <div class="blog blogs blog2">
      <img src="${data.image}" alt="${data.name}" class="blog-image 
      blog-images blog-image2" />
      <div class="blog-text blog-texts blog-texts2">
        <p class="date2">${data.date}</p>
        <h2 class="blog-name">${data.name}</h2>
        <p>${data.paragraph}</p>
      </div>
    </div>
  `;
  })
  .join("");

if (content) {
  content.innerHTML = html;
}

if (recentPosts) {
  recentPosts.innerHTML = html;
}
if (recentPostsContainer) {
  recentPostsContainer.innerHTML = html;
}
