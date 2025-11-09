const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


function passwordGenerator(){
    let password = ""
    for (let i = 0; i < 15; i++){
        password+=characters[Math.floor(Math.random()*characters.length)]
    }
    return password
}

function generatePasswords(){
    let password1 = passwordGenerator()
    let password2 = passwordGenerator()
    let p1 = document.querySelector("#p1")
    let p2 = document.querySelector("#p2")
    p1.textContent = password1
    p2.textContent = password2
}
