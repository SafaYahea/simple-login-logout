let username = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let registerBtn = document.querySelector("#sign-up");

registerBtn.addEventListener('click', function (e) {
    e.preventDefault();
    if (username.value === "" || email.value === "" || password.value === "") {
        alert("please fill data")
    } else {
        /*save data in localstorage */
        localStorage.setItem('username', username.value)
        localStorage.setItem('email', email.value)
        localStorage.setItem('password', password.value)

        /*after 1.5s go to homepage while enter your data */
        setTimeout(() => {
            window.location = "login.html"
        }, 1500);
    }
});