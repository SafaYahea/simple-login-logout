
let userinfo = document.querySelector('#user_info');
let userDom = document.querySelector('#user');
let links = document.querySelector('#links');
let logoutBtn = document.querySelector('#logout');


// جلب اسم المستخدم من localStorage
let username = localStorage.getItem("username");
// إذا كان اسم المستخدم موجودًا
if (username) {
    console.log(username)

    links.remove();
    // عرض معلومات المستخدم
    userinfo.style.display = "flex";
    // وضع اسم المستخدم في العنصر
    userDom.innerHTML = username;

}
// localstorage delete data
logoutBtn.addEventListener('click', function () {
    localStorage.clear();
    setTimeout(() => {
        window.location = "register.html"
    }, 1500)
})
