const corporate_name = "EduDation";//Название проекта
const corporate_email = "edudation@gmail.com";//Почта проекта
const corporate_tel = "+7-(777)-869-08-54"; //Номер проекта
console.log("Объявляю эту строчку началом моего проекта!") //здесь будет прописана важная информация
document.getElementById("corporate_name").textContent = corporate_name;
document.getElementById("corporate_email").textContent = corporate_email;
document.getElementById("corporate_tel").textContent = corporate_tel;
//Начало создания экосистемы для пользователя (не забудь, чтобы кнопки входа и регистрации автоматом удалялись на всех страницах, если пользователь выполнил вход или регистрацию)
let user_login = "Типичный Логин"; //Логин пользователя
document.getElementById("user_login").textContent = user_login;
let a = "1234";
a = Number(a);
console.log(a);