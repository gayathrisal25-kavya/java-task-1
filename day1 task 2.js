let num="12";
let number=Number(num);
let operator="%";
if(num%2==0){
    console.log("Even");
}
else{
    console.log("Odd");
}
let day=4;
switch (day){
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        msg="Its a weakday";
        break;
    case 6:
    case 7:
        msg="Its a weakend";
    default:
        msg="Invalid day";  

}
console.log(msg);
