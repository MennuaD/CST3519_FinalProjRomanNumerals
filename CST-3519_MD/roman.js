
//Task 1
let t1Used = false;
function developer() {
    const head1 = document.querySelector("h1");
    if (!t1Used) {
        const today = new Date();
        head1.innerHTML += (" | Davis, Mennua Netri Herta " + today);
        t1Used = !t1Used;
    }
}

//Task 2
function count(){
    const board = document.querySelector("section");
    const chil = [...board.children];
    chil.forEach( (e, i) => {
        e.innerHTML=(i+1);
        e.style.fontSize = "34.2px";
    })
}

//Task 3
function list(){
    const board = document.querySelector("section");
    const chil = [...board.children];
    let ct = 65;
    let loop = 0;
    let dir = true;
    chil.forEach( (e, i=1) => {
        if(loop == 0){
            e.innerHTML = String.fromCharCode(ct); 
            ct++;
            if(ct == 91){
                loop++;
                ct--;
            }
        }else if(loop == 1){
            e.innerHTML = String.fromCharCode(ct);
            ct--;
            if(ct == 64){
                loop++;
                ct = 97;
            } 
        }else if(loop == 2){
            e.innerHTML = String.fromCharCode(ct);
            ct++;
            if(ct == 123){
                loop++;
                ct--;
            } 
        }else if(loop == 3){
            e.innerHTML = String.fromCharCode(ct);
            ct--;
            if(ct == 96){
                loop++;
                ct = 65;
            } 
        }else if(loop == 4){
            e.innerHTML = String.fromCharCode(ct) + `<sub style="font-size: 12px">${(i)%26 +1}</sub>`;
            ct++;
            if(ct == 91){
                loop++;
                ct =  97;
            } 
        }else if(loop == 5){
            e.innerHTML = String.fromCharCode(ct) + `<sub style="font-size: 12px">${(i)%26 +1}</sub>`;
            ct++;
            if(ct == 123){
                loop++;
                ct =  65;
            } 
        }else if(loop == 6){
            e.innerHTML = `<sup style="font-size: 12px">${(i)%26 +1}</sup>` + String.fromCharCode(ct) + `<sub style="font-size: 12px">${(i)%26 +1}</sub>`;
            ct++;
            if(ct == 91){
                loop++;
                ct =  65;
            } 
        }else{
            e.innerHTML = "";
        }
        
        e.style.fontSize = "24.5px";
        
    })
}

window.onload = () => {

    //Task 1
    document.getElementById("t1").addEventListener('click', () => {
        developer();
    })

    //Task 2
    document.getElementById("t2").addEventListener('click', () => {
        count();
    })

    //Task 3
    document.getElementById("t3").addEventListener('click', () =>{
        list();
    })
};
