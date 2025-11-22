const loginButton = document.querySelector("#loginButton")
const registerButton = document.querySelector("#registerButton")
const enter = document.querySelector("#enter")
const reg = document.querySelector("#reg")
const harshama = document.querySelector("#harshama")
const f_name = document.querySelector("#f_name")
const regPassword = document.querySelector("#regPassword")
const checkPassword = document.querySelector("#checkPassword")
const form = document.querySelector("form")
const userName = document.querySelector("#fname")
const enterPassword = document.querySelector("#enterPassword")
const zzz = document.querySelector("#zzz")

reg.style.display = "none"

registerButton.addEventListener("click", () => {
    enter.style.display = "none"
    reg.style.display = "block"
})

loginButton.addEventListener("click", () => {
    enter.style.display = "block"
    reg.style.display = "none"
})

let users;
if (localStorage.getItem("users") !== null) {
    users = JSON.parse(localStorage.getItem("users"));
}

else {
    localStorage.setItem("users", JSON.stringify([{ name: "bati", pass: "b123" }]));
    users = JSON.parse(localStorage.getItem("users"));
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(regPassword.value, checkPassword.value);
    if (regPassword.value != checkPassword.value) {
        alert("סיסמה שגויה!")
    }
    else {
        console.log(f_name, regPassword);
        users.push({ name: f_name.value, pass: regPassword.value })
        localStorage.setItem("users", JSON.stringify(users))
        f_name.value = "";
        regPassword.value = "";
        checkPassword.value = "";
        enter.style.display = "flex"
        reg.style.display = "none"
    }
})

zzz.addEventListener("click", () => {
    users = JSON.parse(localStorage.getItem("users"));
    const foundUser = users.find(user =>
        user.name === userName.value && user.pass === enterPassword.value
    );
    if (!foundUser) {
        alert("  registerמשתמש אינו קיים במערכת, נא להירשם בכפתור ה");
    } else {
        //שמירת משתמש נוכחי
        localStorage.setItem("foundUser", JSON.stringify(foundUser.name))
        window.location.href ="./html,css,js/homePage.html";
    }
})