// Find the largest of three numbers.
function largest_number(a,b,c){
    if(a>b && a>c){
        return a
    }
    if(b>a && b>c){
        return b
    }
    else{
        return c
    }
}
console.log(largest_number(3,5,32))