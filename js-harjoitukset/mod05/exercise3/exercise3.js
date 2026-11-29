`use strict`;

const form = document.querySelector("form");
const resultsContainer = document.querySelector("#results");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const query = document.querySelector("#query").value;
    
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
        const data = await response.json();
        console.log(`Tulokset: `, data);

        showResults(data);
    } catch (error) {
        console.error(`Virhe haettaessa tietoja`, error);
    }
});

function showResults(data) {

    resultsContainer.innerHTML = "";

    for (const item of data) {
        const show = item.show

        const h2 = document.createElement("h2");
        const a = document.createElement("a");
        const img = document.createElement("img");
        const article = document.createElement("article");
        const div = document.createElement("div");

        h2.textContent = show.name;
        a.textContent = show.url;
        a.href = show.url;
        a.target = "_blank";

        img.src = show.image?.medium;
        img.alt = show.name;
        div.innerHTML = show.summary;

        article.append(h2, img, a, div);
        resultsContainer.append(article);
    }
}