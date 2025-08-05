// //! Understanging backend

// const express = require("express");
// const app = express();


// app.get("/", (req, res) => {
//     res.send("Backend is running!")
// })

// app.listen(3000);


//npm install --save-dev nodemon





// //! Project 
// const express = require("express");
// const cors = require('cors');
// const app = express();

// app.use(cors());


// const employeesData = [
//     { name: 'Asha', salary: 10000, currency: 'usd', image: 'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?cs=srgb&dl=pexels-sulimansallehi-1704488.jpg&fm=jpg' },
//     { name: 'Ali', salary: 12000, currency: 'usd', image: 'https://www.boredpanda.com/blog/wp-content/uploads/2017/11/My-most-popular-pic-since-I-started-dog-photography-5a0b38cbd5e1e__880.jpg' },
//     { name: 'Sara', salary: 11000, currency: 'usd', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH31eW-4fEWN2buCY93E5p2bQz-3rHjpSnLw&s' },
//     { name: 'Omar', salary: 9500, currency: 'usd', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH31eW-4fEWN2buCY93E5p2bQz-3rHjpSnLw&s' },
//     { name: 'Zara', salary: 11500, currency: 'usd', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH31eW-4fEWN2buCY93E5p2bQz-3rHjpSnLw&s' }
// ];


// app.get('/getSalary/:name', (req, res) => {
//     const { name } = req.params

//     const data = employeesData.find(e => e.name.toLowerCase() === name.toLowerCase())

//     return res.json({ Status: 200, data })
// })


// app.get("/", (req, res) => {
//     res.send("Backend is running!")
// })

// app.listen(3000, () => {
//     console.log('server running port 3000')

// });






//! Project 2
// const express = require("express");
// // const cors = require('cors');
// const app = express();


//todo By Me
// let usersData = [];
// let recipesData = [];
// let productsData = [];
// let allData = [];


// fetch('https://dummyjson.com/users')
//     .then(res => res.json())
//     .then(data => {
//         usersData = data.users;
//         updateAllData();
//     })
//     .catch(error => {
//         console.error(error);
//     });



// fetch('https://dummyjson.com/recipes')
//     .then(res => res.json())
//     .then(data => {
//         recipesData = data.recipes;
//         updateAllData();
//     })
//     .catch(error => {
//         console.error(error);
//     });



// fetch('https://dummyjson.com/products')
//     .then(res => res.json())
//     .then(data => { 
//         console.log(data);

//         productsData = data.products;
//         updateAllData();
//     })
//     .catch(error => {
//         console.error(error);
//     });

// function updateAllData() {
//     allData = [
//         { type: 'users', data: usersData },
//         { type: 'recipes', data: recipesData },
//         { type: 'products', data: productsData }
//     ];
// }


// app.get('/all', (req, res) => {
//     // const filterData = allData.find(e => e.type.toLowerCase() === type.toLowerCase())
//     res.json({ status: 200, data: allData });
// });


// app.get('/getAll', async (req, res) => {
//     const recipes = await fetch('https://dummyjson.com/recipes')
//         .then(res => res.json())


//     const products = await fetch('https://dummyjson.com/products')
//         .then(res => res.json())


//     const users = await fetch('https://dummyjson.com/users')
//         .then(res => res.json())


//     res.send({ recipies: recipes, users: users, products: products })
// })

//todo By Sir Ahmed
// app.get('/filter/:firstName', async (req, res) => {
//     try {
//         const { firstName } = req.params;  // Get the name from URL parameter
        
//         const response = await fetch('https://dummyjson.com/users');
//         const data = await response.json();
        
//         // Filter users whose firstName matches the search name
//         const filteredUsers = data.users.filter(user => 
//             user.firstName.toLowerCase().includes(firstName.toLowerCase())
//         );

//         res.json({ 
//             status: 200, 
//             data: filteredUsers 
//         });
//     } catch (error) {
//         res.status(500).json({ 
//             status: 500, 
//             message: 'Error fetching users', 
//             error: error.message 
//         });
//     }
// });


// app.listen(4000, () => {
//     console.log('server running port 4000')
// });





//! Learning Route router.js
const express = require("express");
const app = express();

const port = 3000;

app.get("/", (req, res) => {
    res.send("Backend is running!")
})

app.listen(port , () => {
    console.log(`Server is running on http://localhost:${port}`);
});
