// Find the sum of digits of a number.
function sum_of_numbers(num){
    let sum = 0
    let sum_string = num.toString()
    for(let i=0; i<sum_string.length; i++){
        sum = sum + parseInt(sum_string[i])
    }
    return sum

}
console.log(sum_of_numbers(1234))