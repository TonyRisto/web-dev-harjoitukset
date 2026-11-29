const form = document.querySelector("form");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const query = document.querySelector("#query").value;
    
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
        const data = await response.json();
        console.log(`Tulokset: `, data);
    } catch (error) {
        console.error(`Virhe haettaessa tietoja`, error);
    }
});