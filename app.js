// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 1-masala ==============

// const objUser = { name: "Ali", age: 25 };

// function getUserInfo(user = objUser) {
//     return "Foydalanuvchi ismi: " + user.name + ", yoshi: " + user.age;
// }
// console.log(getUserInfo()); 


// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 2-masala ==============

// const objProduct = { name: "Telefon", price: 1000 };

// function addTax(product = objProduct) {
//     product.priceWithTax = product.price * 1.12;
//     return product;
// }
// console.log(addTax()); 


// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 3-masala ==============

// function carInfo(user){
//     return "Bu " + user.color + " rangli " + user.model + ", " + user.year + "-yil";
// }

// let mashina = { model: "Cobalt", year: 2022, color: "oq" };
// console.log(carInfo(mashina));



// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 4-masala ==============

// const objCar = { model: "Cobalt", year: 2022, color: "oq" };

// function carInfo(car = objCar) {
//     return "Bu " + car.color + " rangli " + car.model + ", " + car.year + "-yil";
// }

// console.log(carInfo()); 

// const objCar2 = { model: "Tico", year: 2005, color: "qizil" };
// console.log(carInfo(objCar2)); 




// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 5-masala ==============

// const objUser = { name: "Ali", email: "ali@gmail.com" };

// function hasEmail(user = objUser) {
//     return user.email ? true : false;
// }

// console.log(hasEmail()); 

// const objUser2 = { name: "Ali" };
// console.log(hasEmail(objUser2)); 




// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 6-masala ==============

// const objCar = { model: "Cobalt", distance: 150, time: 3 };

// function calculateSpeed(distance = objCar.distance, time = objCar.time) {
//     let speed = distance / time;
//     objCar.speed = speed;
//     console.log(objCar);
// }

// calculateSpeed();




// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 7-masala ==============

// const objWorker = {name:"Ali", start:9, end:18};

// const calculateWorkTime = (startTime = objWorker.start, endTime = objWorker.end) => {
//     let workTime = endTime - startTime;
//     objWorker.hoursWorked = workTime;
//     console.log(objWorker);
// };

// calculateWorkTime(10, 20);



// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 8-masala ==============

// const objSide = {side:4};

// const calculateVolume = (side = objSide.side) => {
//     let volumeResult = side ** 3;
//     objSide.volume = volumeResult;
//     console.log(objSide);
// };

// calculateVolume(8);


// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 9-masala ==============

// const userAccount = {username:"test", password: "12345678"};

// const isPasswordStrong = (pass = userAccount.password) => {
//     if(pass.length >= 6) userAccount.isStrong = true;
//     else userAccount.isStrong = false;
//     console.log(userAccount);
// };

// isPasswordStrong();


// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 10-masala ==============

// const objInfo = {name:"Laylo", age:20};

// const calculateBirthYear = (age = objInfo.age) => {
//     let birthYear = 2025 - age;
//     objInfo.birthYear = birthYear;
//     console.log(objInfo);
// };


// calculateBirthYear();



// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 11-masala ==============

// const userInfo = {name:"Ulug'bek", age:20};
// Object.freeze(userInfo);

// const frozenChecker = (user = userInfo) => {
//     user.age = 22;
//     if (Object.isFrozen(user)) console.log("Object is frozen.");
//     else console.log(user);
// };

// frozenChecker();





// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 12-masala ==============

// const car = Object.freeze({model:"Malibu"});

// function checkFrozenStatus(carObj = car) {
//     if (Object.isFrozen(carObj)) console.log("Frozen: True");
//     else console.log("Frozen: False");
// }

// checkFrozenStatus();



// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 13-masala ==============

// const objPerson = {name:"Ali"};
// Object.seal(objPerson);

// function addPropertys(){
//     objPerson.age = 22;
//     objPerson.name = "Vali";

//     if (Object.isSealed(objPerson)) console.log("Cannot add new property");
//     else console.log(objPerson);

//     console.log(objPerson);
// }

// addPropertys();



// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 14-masala ==============

// const phone = {brand:"iPhone"};
// Object.seal(phone);

// function itIsSealed() {
//     if (Object.isSealed(phone)) console.log("Sealed");
//     else console.log("Not-Sealed");
// }

// itIsSealed();


// ]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
// ============ 15-masala ==============

// const book = {title:"JS Fundamentals", author:"Mirzo"};

// function checkProperty(obj = book, key = "title") {
//     if (obj[key]) console.log(true);
//     else console.log(false);
// }

// checkProperty(book, "author");