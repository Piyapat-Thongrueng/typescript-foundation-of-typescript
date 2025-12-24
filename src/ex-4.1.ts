type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return user.age === undefined ? false : user.age >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false
const result1 = isAdult({ id: "u02", name: "James", age: 35 });
console.log(result1);


// Error ที่เจอคือ
// เพราะ property age เป็น optinal(?) ซึ่งอาจจะมีค่าเป็น undefined ทำให้เราต้องเขียน type narrowing กันไว้
