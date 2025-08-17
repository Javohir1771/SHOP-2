

let login = document.querySelector(`#login`);
let password = document.querySelector(`#password`);
let one = document.querySelector(`#one`);

let loginUser = "123456";
let passwordUser = "12345";

if (one) {
  one.addEventListener(`click`, (e) => {
    e.preventDefault();
    if (login.value === loginUser && password.value === passwordUser) {
      window.location.href = "about.html";
    } else {
      alert("Login yoki parolingiz xato");
    }
  });
}

function changeEye() {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const shopBtn = document.querySelector("#shopBtn");

  if (shopBtn) {
    shopBtn.addEventListener("click", () => {
      window.location.href = "second.html";
    });
  }
});