let x=10;
const y=20;
console.log("let/const:",x,y);
const add=(a,b)=>a+b;
console.log("arrow add: ",add(5,3));
const name="dhivakar";
console.log('hello ${name}, welcome to Es6!');

const nums=[100,200];
const [n1,n2]=nums;
console.log("array destructure:",n1,n2);

const user={id: 1,uname: "Anil"};
const{id,uname}=user;
console.log("object destructure:",id,uname);

const promise=new Promise(resolve=>{
    setTimeout(()=> resolve("promise resolved!"),1000);
});
promise.then(msg=> console.log("promise:",msg));

const fetchData = async () => {
    const data = await promise;
    console.log("Async/Await:", data);
};
fetchData();

//event loop
console.log("Event loop start");
setTimeout(() => console.log("Timeout Executed"),0);
console.log("Event Loop End");

function outer(){
    let count=0;
    return function inner(){
        count++;
        return count;

    };
}
const counter=outer();
console.log("Closure:",counter());
console.log("Closure:",counter());
console.log("Closure:",counter());

console.log("Hoisting Example:");
var a=50;
console.log(a);



