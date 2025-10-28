// Check whether a number is even or odd.
async function even_odd(num){
    if(num%2==0){
        return 'even'
    }else{
        return 'odd'
    }
}
const result =  even_odd(5)
console.log(result)