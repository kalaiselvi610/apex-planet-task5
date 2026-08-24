function scrollPortfolio(){

document.getElementById("portfolio")
.scrollIntoView({
behavior:"smooth"
});

}

const form=document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

let msg=document.getElementById("msg");

if(name==""||email==""||message==""){

msg.style.color="red";
msg.innerHTML="Please fill all fields.";

return;

}

let pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(pattern)){

msg.style.color="red";
msg.innerHTML="Invalid Email";

return;

}

msg.style.color="green";
msg.innerHTML="Message Sent Successfully.";

form.reset();

});

const btn=document.getElementById("themeBtn");

btn.onclick=function(){

document.body.classList.toggle("dark");

};

let topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>200){

topBtn.style.display="block";

}
else{

topBtn.style.display="none";

}

};

topBtn.onclick=function(){

window.scrollTo({

top:0,
behavior:"smooth"

});

};