function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } else {
    return "Not a string"
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// เรากำหนดให้ function return ค่าออกมาเป็น string แต่ใน console.log บรรทัดที่ 6 ใส่ค่าเป็นตัวเลข