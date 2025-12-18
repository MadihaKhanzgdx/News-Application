let cards = document.getElementById("cards");
let input = document.getElementById("input");
function searchData() {
    cards.innerHTML = "";
let API =   `https://newsapi.org/v2/everything?q=${input.value}&from=2025-11-18&sortBy=publishedAt&apiKey=970d53d71073471ab57cf0d65ecce3b0`
if (input.value.trim() === "") {
  alert("Please enter a search term");
  return;
}

fetch(API) .then(response => response.json())
  .then(res => {
    console.log(res);
    if(!res.articles) {
  alert("No articles found");
  return;
}


res.articles.forEach(item => {
cards.innerHTML += `
<div class="col-sm-6 col-md-4 col-lg-3 mb-4">
  <div class="card h-100">
    <img src="${item.urlToImage || 'https://via.placeholder.com/400x200'}" class="card-img-top" alt="News Image" onerror="this.src='https://via.placeholder.com/400x200'">
    <div class="card-body d-flex flex-column">
      <h5 class="card-title">${item.title}</h5>
      <p class="card-text">${item.description || "No description available"}</p>
      <small class="card-date">${new Date(item.publishedAt).toDateString()}</small>
      <a href="${item.url}" target="_blank" class="mt-auto btn btn-sm btn-primary">Read More</a>
    </div>
  </div>
</div>`;

})
}).catch(error => console.log(error));
}

    