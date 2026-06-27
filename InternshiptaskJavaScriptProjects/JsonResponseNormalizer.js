// sample data Api sae lia 
const apiResponse = {
  data: [
    { id: 101, title: "JS Basics", status: "published", author: { name: "Ali" }, views: 150, trackingId: "xyz1" },
    { id: 102, title: "Advanced CSS", status: "draft", author: { name: "Zain" }, views: 20, trackingId: "xyz2" },
    { id: 103, title: "React Guide", status: "published", author: { name: "Sana" }, views: 500, trackingId: "xyz3" }
  ]
};

// Function 1: published articels filter krnae hain 
function getPublishedArticles(response) {
  return response.data.filter(article => article.status === "published");
}

// Function 2: articles ko objects main convert krna ha 
function toArticleSummary(article) {
  return {
    id: article.id,
    title: article.title,
    authorName: article.author?.name, // Nested property safely access ki
    views: article.views
  };
}

// Function 3:dono  functions ki summary likhni ha 
function normalizeArticles(response) {
  const publishedList = getPublishedArticles(response);
  return publishedList.map(article => toArticleSummary(article));
}

console.log(normalizeArticles(apiResponse));
