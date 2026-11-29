let colors=["blue","red","yellow","purple","pink","green"]
function huss(){
    let secret=[];
    for(let i=0;i<4; i++)
    {
let pick= Math.floor(Math.random()*colors.length)
secret.push(colors[pick]);
    }
    console.log(secret);
    return secret;
}
function check(secret,guess){
    let used=["not used","not used","not used","not used"]
    let result=[];
    for(let i=0;i<4;i++)
    {
        if(guess[i]==secret[i]){
            used[i]="taken";
            result.push("green");
        }
        }
        for(let i=0;i<4;i++){
            if(guess[i]!=secret[i]){
            let j=0;
          while (j<4 && (guess[i]!=secret[j] || used[j]=="taken" )) {
            j++;
          }
          if(j<4 ){
            used[j]="taken";
            result.push("red");
          }
        }
    }
    return result;
    }
    

huss();
console.log(check(["red","blue","pink","green","yellow","purple"],["red","pink","blue","blue","purple","yellow"]));