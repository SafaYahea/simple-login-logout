let username = document.querySelector('#username');
let password = document.querySelector('#password');
let loginBtn = document.querySelector('#sign_in');
let getUser = localStorage.getItem("username");
let getPassword = localStorage.getItem("password");

loginBtn.addEventListener('click', function (e) {
    e.preventDefault();

    if (username.value === "" || password.value === "") {
        alert("please fill data")
    } else {
        if ((getUser && getUser.trim() === username.value.trim()) && (getPassword && getPassword === password.value)) //trim function remove space
        {
            window.location = "index.html";
        } else {
            console.log("username or password is wrong !!");

        }

    }
})