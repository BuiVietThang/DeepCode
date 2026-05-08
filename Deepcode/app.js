import { weatherService } from "./service/weather.js";
import { apiPosts } from "./service/posts.js";

async function showWeatherByCity(cityName) {
  try {
    const data = await weatherService.getWeatherByCity(cityName);
    console.log(data);
  } catch (error) {
    console.error("Error fetching weather data:", error.message);
  }
}

showWeatherByCity("HaNoi")
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Error fetching weather data:", error.message);
  });
// Import cả 2 mảng từ file posts.js

// async function showPostAndComments(postId) {
//   try {
//     const post = await apiPosts.getPostById(postId);
//     console.log("Post:", post);
//     const comments = await apiPosts.getCommentsByPostId(postId);
//     console.log("Comments:", comments);
//   } catch (error) {
//     console.error("Error fetching post or comments:", error.message);
//   }
// }

// showPostAndComments(1);
