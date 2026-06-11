// const movies = [
//     {name:'Avatar 3D', year:2008, rating:9},
//     {name:'Titanic', year:1997, rating:7},
//     {name:'Forsaj 9', year:2020, rating:4},
//     {name:'Avengers', year:2012, rating:6},
// ]

// const names = ['Ibrohim', 'Aziz', 'Muzaffar', 'Amir' ]
// const sortNames = names.sort();
// console.log(sortNames)
 // sort


// const numbers =[3,1,4,2,5,88,99,444,322435,]
// const sortNumbers = numbers.sort((a,b) => {
//     return a - b
// })
// console.log(sortNumbers)

// const sortNumbers = movies.sort((a,b)  =>{
// return a.rating - b.rating
// })
// console.log(sortNumbers)


//sort


// const words = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple']
// const wordsCount = words.reduce((acc,word) =>{
//     acc[word] = (acc[word]|| 0) +1;
//     return acc ;
// }, {})
// console.log(wordCount)


// const products = [  
//     { name: "Telefon", price: 300 },
//     { name: "Planshet", price: 200 },
//     { name: "Noutbuk", price: 500 },
//     { name: "Quloqchin", price: 100 }
// ];
// const productsDiv = document.getElementById("products");
// const total = document.getElementById("total");
// const sortBtn = document.getElementById("sortBtn");

// function render() { 
//     productsDiv.innerHTML = products.map(item => `
//         <div class="card">
//             <h3>${item.name}</h3>
//             <p>${item.price}$</p>
//         </div>
//     `).join("");

    
//     const sum = products.reduce((acc, item) => acc + item.price, 0);
//     total.textContent = `Jami summa: ${sum}$`;
// }
// render();
// sortBtn.onclick = () => {
//     products.sort((a, b) => a.price - b.price);

//     render();
// };


const products = [  
    { name: "Telefon", price: 300 },
    { name: "Planshet", price: 200 },
    { name: "Noutbuk", price: 500 },
    { name: "Quloqchin", price: 100 }
];

const sortNumbers = products.sort((a,b)=>{
    return a.price - b.price
})
console.log(sortNumbers)

// const product = [
//     {name: "Messi", number:10},
//     {name: "Ronaldo", number:7 },
//     {name: "Neymar", number:11},
//     {name: "Yamal", number:10},
//     {name:"Mbape", number:10}
// ]
// const sortNumber = product.sort((a,b) =>{
//     return a.number - b.number
// })
// const productsDiv = document.getElementById("products");
// const total = document.getElementById("total");
// const sortBtn = document.getElementById("sortBtn");


