const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9])[A-Za-z0-9!@#$%^&*]{6,10}$/;
const myform=document.querySelector(".myform")
myform.kamron.addEventListener("keyup",(e)=>{
    let result=regex.test(e.target.value)
    console.log(e);
    
    if(result){
        myform.kamron.setAttribute("class","succes")
    }
    else{
        myform.kamron.setAttribute("class","error")
    }
})