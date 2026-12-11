let form = document.querySelector("#myform");
let button = document.querySelector("#button");
let store =[];
let username =document.querySelector("#Name");
let phone =document.querySelector("#Phone");
let age =document.querySelector("#Age");
let email =document.querySelector("#Email");
button.addEventListener ('click',function(){
  store.push({
    username:username.value,
    email:email.value,
    phone:phone.value,
    age:age.value});
console.log(store);
});



