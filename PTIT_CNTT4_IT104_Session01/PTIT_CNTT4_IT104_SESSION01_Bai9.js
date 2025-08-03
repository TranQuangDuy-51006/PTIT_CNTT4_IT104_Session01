const gopMangSapXep = (arr1,arr2)=>{
    const mangTong = [
        ...arr1,
        ...arr2
    ]
    return mangTong.sort();
}
console.log(gopMangSapXep([1, 2, 3, 5, 9], [4, 6, 7, 8]));