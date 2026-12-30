// function
// block of code
//
//Default Function
function hello(){
    console.log("This is function");
}
hello()

//Tyypes of Function

//Name Fun
// function.add(p,q){
//     console.log(p+q);
// }
// add(56,4)

//Ananomous Fun

// function(p,q){
//     console.log(p+q);
// }
// (56,4)

//IIF
// (
//     function(P,q){
//         console.log(p+q);
//     }
//     (56,4)
// )

//Fun with Exp
let sub=function(p,q){
    console.log(p-q);
}
sub(56,4)

//Arrow Fun
let div=((x,y)=>{
    console.log(x/y);
})
div(45,5)

//Nested Fun

function grandparent(){
    console.log("I am GP");

    function parent(){
        console.log("I am parent");

        function child(){
            console.log("I am child");
        }
        return child
    }
    return parent
}
grandparent()()()