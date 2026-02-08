//Loops  nested (verschachtelt)
function main(){

let days = 7
let weeks =5

for (let i = 1; i <= weeks; i++) {
    console.log("Woche: " + i);    //+ oder ,

    for(let j = 1; j<=days; j++){
        console.log("Tag: ", j, "Woche: ", i);
    }

}



}