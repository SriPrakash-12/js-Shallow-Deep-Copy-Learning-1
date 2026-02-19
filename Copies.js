// Shallow Copy:-

// shallow copy in neasted objects case will modify the parent object

// property value, if cloned object property value is chnaged.

const uses = {
     name : "sri praksh",
     add :{
        city : "ooty",
        pincode : 643004
     }
};

const copyUses = {... uses};

copyUses.add.city = "coimbatore";
copyUses.add.pincode = 234432

console.log(uses.add.city);
console.log(copyUses.add.city);
console.log(uses.add.pincode);
console.log(copyUses.add.pincode);



// ------------------------------------


// 2️⃣ Deep Copy:-

// but deep copy will not modify the parent object property value

// it only modify the copied object only

const userss = {
  name: "Sri",
  address: {
    city: "Ooty"
  }
};

const deepCopy = JSON.parse(JSON.stringify(userss));

deepCopy.address.city = "Chennai";

console.log(userss.address.city);    
console.log(deepCopy.address.city);