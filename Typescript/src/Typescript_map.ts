//node Typescript_map.js
let person = new Map<string,any>(
    [
    ["id",1],
    ["name","Run Dalish"],
    ["Gender ",'M'],
    ["Phone Number","09968768"]
    ]
);
person.set("adddress","Pnom Penh");
person.forEach((v,k) => {
    console.log(`${k} : ${v}`);
});
// Map
let persons = new Map<string, any>([
    ["Person1", { id: 1, name: "Phanith" }],
    ["Person2", { id: 2, name: "Dara" }],
    ["Person3", { id: 3, name: "Sok" }]
]);

persons.forEach((v, k) => {
    console.log(`${k} : ${v}`);
});
// hello nah