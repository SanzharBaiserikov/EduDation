document.getElementById("ButtonForLogin").onclick = function() { //Смена Логина пользователя с неопределенного в определенный
        console.log("Все работает!");                
        user_login = document.getElementById("login").value;
        document.getElementById("user_login").textContent = user_login;
}