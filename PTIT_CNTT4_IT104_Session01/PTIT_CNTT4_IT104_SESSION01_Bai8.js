function chenMang(mang1, mang2, viTri) {
  if (typeof viTri !== "number" || viTri < 0 || viTri > mang1.length) {
    return "Vị trí chèn không hợp lệ";
  }
  const ketQua = [...mang1.slice(0, viTri), ...mang2, ...mang1.slice(viTri)];
  return ketQua;
}

console.log(chenMang([1, 2, 5, 6], [3, 4], 2));
console.log(chenMang(["a", "b", "e", "f"], ["c", "d"], 2));
