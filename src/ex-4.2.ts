function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } else {
    return "Not a string";
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// data เป็น type unknown ซึ่งยังไม่ได้กำหนด data type ไว้ชัดเจนทำให้ไม่สามารถใช้
// string method อย่าง toUpperCase() ได้ กรณีนี้ fn ต้องการ return เป็น string เราจึงต้องเขียน type narrowing ที่รัดกุมก่อน
