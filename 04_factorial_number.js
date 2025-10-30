function factorial(num){
    let factorial_number = 1
    while(num>1){
        factorial_number = factorial_number * num
        num = num -1
    }
    return factorial_number
}

console.log(factorial(5))