const check = (value) => {
    if (typeof value !== 'number') {
        return`${value} not is number`;
    }
    if(value % 2 === 0){
        return `${value} is an even number`
    }else{
        return `${value} is odd`
    }
};

console.log(check("a"));
console.log(check(10));
console.log(check(7));
