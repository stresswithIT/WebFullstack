let person = new Map<string, any>(
    [
["Student1 ", "Dara"],
["Student2", "Phanith"],
["Student3","Dalish"],
["Student4","Chaiya"]
    ]
);
person.set("Student5","Seyha");
person.delete("Student2");
person.forEach((v,k)=>{
    console.log (`${k}: ${v}`);
})
console.log(person.has("Student3"));
console.log(person.size);
