// Check whether a number is a prime number.
function prime_number(num){
    for(let i=2; i<num; i++){
        if(num % i ==0){
            return false
            
        }
        // else {
        //     return true
        // }
    }
    return true






}
console.log(prime_number(1211))