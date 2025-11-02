// Count how many times a character appears in a string.
function char_apper(str, char_count){
    let count = 0
    for(let i=0; i<=str.length; i++){
        if(char_count == str[i]){
            count ++
        }
    }
    return count
}
console.log(char_apper("hello world", 'l'))