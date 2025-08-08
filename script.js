const galleryList = document.getElementById("gallery-list");
const loader = document.querySelector(".gallery__loader");
const buttons = document.querySelectorAll(".gallery__btn");

const apiEndpoints = {
  cats: "https://api.thecatapi.com/v1/images/search?limit=12",
  dogs: "https://dog.ceo/api/breeds/image/random/12",
};

function toggleLoader(show) {
  loader.classList.toggle("hidden", !show);
}

function clearGallery() {
  galleryList.innerHTML = "";
}

function fetchImages(type) {
  toggleLoader(true);
  clearGallery();

  fetch(apiEndpoints[type])
    .then((response) => {
      if (!response.ok) {
        throw new Error("Ошибка при загрузке изображения");
      }
      return response.json();
    })
    .then((data) => {
      let images = [];

      if (type === "dogs") {
        images = data.message;
      } else if (type === "cats") {
        images = data.map((item) => item.url);
      }

      images.forEach((url) => {
        const img = document.createElement("img");
        img.src = url;
        img.alt = "Фото";
        img.classList.add("gallery__item");
        galleryList.appendChild(img);
      });
    })
    .catch((error) => {
      console.error("Ошибка при загрузке изображений:", error);
      alert(
        "Произошла ошибка при загрузки изображений. Пожалуйста, попробуйте позже."
      );
    })
    .finally(() => {
      toggleLoader(false);
    });
}

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const type = button.dataset.type;
    fetchImages(type);
  });
});

fetchImages(cats);
