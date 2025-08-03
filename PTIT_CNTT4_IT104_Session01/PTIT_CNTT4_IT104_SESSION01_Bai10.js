const nhomChuoi = (str)=>{
    const nhomChuoi = {};
    str.forEach(element => {
        const check = element.split('').sort().join('');
        if(!nhomChuoi[check]){
            nhomChuoi[check] = [];
        } 
        nhomChuoi[check].push(element);
    });
    return Object.values(nhomChuoi);
}

const result = nhomChuoi(["eat", "tea", "tan", "ate", "nat", "bat"]);

console.log(result);

