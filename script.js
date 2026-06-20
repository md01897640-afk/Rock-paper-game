let box1=document.querySelector(`.image`);
 let score=JSON.parse( localStorage.getItem(`score`));
let nval=document.querySelector(`.val`);
let ndev=document.querySelector(`.dev`);
if(score===null){
    score={
        you:0,
        com:0,
    }
}

box1.addEventListener(`click`,()=>{
    function game(){
      
    let program=Math.random();
    if(program>=0 && program<=1/3){
        computermove=`rock`
    }else if(program>=1/3 && program<2/3){
        computermove=`paper`
    }else if(program>=2/3 && program<1){
        computermove=`scissors`
    }

     result=``
    if(computermove===`rock`){
        result=`play is draw`
    }else if(computermove===`paper`){
        result=`you have lose`
    }else if(computermove===`scissors`){
        result=`you have won`}


        if(result==`you have won`){
        score.you=score.you+1;
        nval.innerText=score.you}
        else if(result==`you have lose`){
        score.com=score.com+1;
        ndev.innerText=score.com
    }else if (result==`play is draw`){
        score.you=score.you+1;
        score.com=score.com+1;
        nval.innerText=score.you;
        ndev.innerText=score.com;

    }
    localStorage.setItem(`score`,JSON.stringify(score));
    }
    game()
})

let box2=document.querySelector(`.image2`);


box2.addEventListener(`click`,()=>{
    function game(){
      
    let program=Math.random();
    if(program>=0 && program<=1/3){
        computermove=`rock`
    }else if(program>=1/3 && program<2/3){
        computermove=`paper`
    }else if(program>=2/3 && program<1){
        computermove=`scissors`
    }

     result=``
    if(computermove===`rock`){
        result=`you have won`
    }else if(computermove===`paper`){
        result=`play is draw`
    }else if(computermove===`scissors`){
        result=`you have lose`}


        if(result==`you have won`){
        score.you=score.you+1;
        nval.innerText=score.you}
        else if(result==`you have lose`){
        score.com=score.com+1;
        ndev.innerText=score.com
    }else if (result==`play is draw`){
        score.you=score.you+1;
        score.com=score.com+1;
         nval.innerText=score.you;
          ndev.innerText=score.com;
    }
    localStorage.setItem(`score`,JSON.stringify(score));
    }
    game()
})

let box3=document.querySelector(`.image3`);

box3.addEventListener(`click`,()=>{
    function game(){
      
    let program=Math.random();
    if(program>=0 && program<=1/3){
        computermove=`rock`
    }else if(program>=1/3 && program<2/3){
        computermove=`paper`
    }else if(program>=2/3 && program<1){
        computermove=`scissors`
    }

     result=``
    if(computermove===`rock`){
        result=`you have lose`
    }else if(computermove===`paper`){
        result=`you have won`
    }else if(computermove===`scissors`){
        result=`play is draw`}


        if(result==`you have won`){
        score.you=score.you+1;
        nval.innerText=score.you}
        else if(result==`you have lose`){
        score.com=score.com+1;
        ndev.innerText=score.com
    }else if (result==`play is draw`){
        score.you=score.you+1;
        score.com=score.com+1;
         nval.innerText=score.you;
          ndev.innerText=score.com;
    }
    localStorage.setItem(`score`,JSON.stringify(score));tg
    }
    game()
})
let box4=document.querySelector(`#chance`)
box4.addEventListener(`click`,()=>{
    score.you=0,
    score.com=0,
     ndev.innerText=score.com;
      nval.innerText=score.you;
      localStorage.removeItem(`score`);    
      }
)