
    let change=document.querySelector('.display');
    // change.innerText="hello"
    let msg="";
    document.querySelector(".bodycal").addEventListener("click",(e)=>{
        if(e.target.innerText== "="){
            if(!msg){
                change.innerText="Error";
            }else{
                msg=Number(msg[0])+Number(msg[2]);
                change.innerText=msg;
            }

        }else{
        msg+=e.target.innerHTML;
        change.innerHTML=msg;
        console.log(e.target)
        }
    })
    
