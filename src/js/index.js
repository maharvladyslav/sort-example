import { movies } from "./movie-data.js";

const select = document.querySelector("#movieFilter");
const container = document.querySelector(".movie-container");

const renderMovies = (markup, container) => {
  if (!container) {
    console.log("Упс! Немає такого контейнера");
    return;
  }
  container.innerHTML = markup;
};

const createHtml = (arr) => {
  return arr
    .map(
      ({ title, year, rating, poster }) => `
      <article class="movie-card">
        <div class="movie-poster">
          <img src="${poster}" alt="${title}" />
        </div>
        <div class="movie-info">
          <h3 class="movie-title">${title}</h3>
          <p class="movie-year">Рік: ${year}</p>
          <p class="movie-rating">⭐ ${rating}</p>
        </div>
      </article>
    `,
    )
    .join("");
};

renderMovies(createHtml(movies), container);

select.addEventListener("change", () => {
  const value = select.value;

  let sortedMovies = [...movies];

  switch (value) {
    case "title-asc":
      //  сортувати тут за назвою (А-Я)
      break;

    case "title-desc":
      //  сортувати тут за назвою (Я-А)
      break;

    case "year-asc":
      //  сортувати тут за роком (старі → нові)
      break;

    case "year-desc":
      //  сортувати тут за роком нові → старі)
      break;

    case "rating-asc":
      //  сортувати тут за рейтингом (низький → високий)
      break;

    case "rating-desc":
      //  сортувати тут за рейтингом (високий → низький)
      break;
  }

  const sortedMarkup = createHtml(sortedMovies);
  renderMovies(sortedMarkup, container);
});
