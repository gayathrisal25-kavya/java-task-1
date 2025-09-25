const marks="90";
let a=Number(marks);
switch(true){
    case (a>=90&&a<=100):
        grade='A';
        break;
    case (a>=75&&a<=89):
        grde='B';
        break;
    case (a>=50&&a<=74):
        grade='c';
        break;
    case(a<50):
    grade='Fail';
    break;
    default:
        grade="Invalid Marks";    
}
console.log(grade);
