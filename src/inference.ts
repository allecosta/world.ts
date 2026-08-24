const names = ['Léia', 'Anakin', 'Luke'];

names.forEach(name => {
    console.log(name.charAt(0));
});

const namesLength = names.map(name => {
    return name.length;
});

console.log(namesLength);

const user = {
    id: 0,
    name: "Kenobi",
    email: "kenobi@gmail.com",
    active: true,
    details: {
        price: 10.5555,
        address: {
            city: "NY",
            country: "USA"
        }
    }
};

console.log(user.name.toUpperCase());
console.log(user.details.price.toFixed(1));
console.log(user.details.address.city.toLocaleLowerCase());

let name1 = "Vader";
const name1const = "Vader" as const;

console.log( typeof name1);
console.log( typeof name1const);

const user1 = {
    id: 1,
    name: "Vader",
    role: ["lord", "sith"]
} as const;

console.log(user1.name);

/*
try {
   user1.name = "Palpatine";
   console.log("Modified name:", user1.name); 
} catch (e) {
    console.log("OPS! Cannot modify readonly property 'name'")
}*/

function processValue(value: string | number) {
    /*if ( typeof value === 'string') 
        console.log(value.toUpperCase());
    else
        console.log(value.toFixed(2));*/

    typeof value === 'string' ? console.log(value.toUpperCase()) : console.log(value.toFixed(2)) 
}

interface Circle {
    kind: "circle";
    radius: number;
}

interface Square {
    kind: "square";
    size: number;
}

//type Shape = Circle | Square;

function area(shape: Circle | Square) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
            break;
        case "square":
            return shape.size ** 2;
            break;
    }
}

processValue("hello");
processValue(9.106);

console.log(area({kind: "circle", radius: 2}));
console.log(area({kind: "square", size: 3}));

