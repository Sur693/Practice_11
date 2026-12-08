const changeNameBtn = document.querySelector("#changeNameBtn");
const username = document.querySelector("#username");
const nameInput = document.querySelector("#nameInput");
const nameNew = document.querySelector("#nameNew");

const likeBtn = document.querySelector("#likeBtn");
const likes = document.querySelector("#likes");

const themeBtn = document.querySelector("#themeBtn");

const bioBtn = document.querySelector("#bioBtn");
const bio = document.querySelector("#bio");

const dopBtn = document.querySelector("#dopBtn");
const flowers = document.querySelector("#flowers");

const profileImage = document.querySelector("#profileImage");
const changePhotoBtn = document.querySelector("#changePhotoBtn");

let likeCount = 0;


// подсказка для каждой кнопки 
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("mouseover", () => {
        button.title = "Нажмите, чтобы выполнить действие";
    });
});

// изменение фото
changePhotoBtn.addEventListener("click", () => {
    if (profileImage.src.includes("images/flower1.jpg")) {
        profileImage.src = "images/flower2.jpg";
    } else {
        profileImage.src = "images/flower1.jpg";
    }
});

// появление поля для нового имени
changeNameBtn.addEventListener("click", () => {
    nameNew.classList.toggle("hidden");
});

// изменение имени
// изменение имени
nameInput.addEventListener("input", (event) => {
    if (event.target.value.trim() !== "") {
        username.textContent = event.target.value;
    }
});

// подсчет лайков
likeBtn.addEventListener("click", () => {
    likeCount++;
    likes.textContent = likeCount;
});

// скрытие и показ биографии
bioBtn.addEventListener("click", () => {
    bio.classList.toggle("hidden");

    if (bio.classList.contains("hidden")) {
        bioBtn.textContent = "Показать биографию";
    } else {
        bioBtn.textContent = "Скрыть биографию";
    }
});

// появление поля дополнительной ифнормации
dopBtn.addEventListener("click", () => {
    flowers.classList.toggle("hidden");
});

// темная тема
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }
});

// сброс имени и лайков
resetBtn.addEventListener("click", (event) => {
    username.textContent = "Екатерина";
    likeCount = 0;
    likes.textContent = likeCount;
});
