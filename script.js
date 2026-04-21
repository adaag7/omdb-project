function searchMovie() {
    const input = document.getElementById("searchInput").value;
    const resultDiv = document.getElementById("movieResult");

    if (!input.trim()) return;

    resultDiv.innerHTML = "<p>Searching...</p>";

    fetch(`https://www.omdbapi.com/?s=${input}&apikey=a6964510`)
        .then(res => res.json())
        .then(data => {

            resultDiv.innerHTML = "";

            if (!data.Search) {
                resultDiv.innerHTML = "<p>No movies found</p>";
                return;
            }

            data.Search.forEach(movie => {

                const poster =
                    movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://via.placeholder.com/300x450";

                const card = document.createElement("div");
                card.className = "movie-card";

                card.innerHTML = `
                    <h2 class="title">${movie.Title}</h2>
                    <p class="year">${movie.Year}</p>
                    <img src="${poster}">
                    <p class="desc">Click for details</p>
                `;

                card.onclick = () => getDetails(movie.Title);

                resultDiv.appendChild(card);
            });
        })
        .catch(() => {
            resultDiv.innerHTML = "<p>Error loading movies</p>";
        });
}


// DETAILS
function getDetails(title) {
    const resultDiv = document.getElementById("movieResult");

    resultDiv.innerHTML = "<p>Loading...</p>";

    fetch(`https://www.omdbapi.com/?t=${title}&apikey=a6964510`)
        .then(res => res.json())
        .then(data => {

            resultDiv.innerHTML = `
                <div class="detail-card">

                    <h2 class="title">${data.Title}</h2>
                    <p class="year">${data.Year}</p>

                    <img src="${data.Poster}">

                    <p class="desc">${data.Plot}</p>

                    <p><strong>Genre:</strong> ${data.Genre}</p>
                    <p><strong>Director:</strong> ${data.Director}</p>

                    <button onclick="location.reload()">⬅ Back</button>
                </div>
            `;
        });
}
