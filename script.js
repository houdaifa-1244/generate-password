const passwrdBox = document.getElementById("password")
const lenght = 12;

const ipperCase = "ABCDEFGHIJKLMNOPQRSTUYWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&*()_+~|}{[]></-="

const allChars = ipperCase + lowerCase + number + symbol

function creatPassword(){
    let password = ""; 


    while (lenght > password.length) {
        password += allChars[Math.floor(Math.random() * allChars.length)];

    } 
    passwrdBox.value = password;
}

function copyPassword(){
    passwrdBox.select()
    document.execCommand("copy")
    

}






