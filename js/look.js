let foodsSelect = document.getElementById("foodsSelect")
let customersList = document.querySelector(".customers-list")
let userAdd = document.getElementById("userAdd")
let ordersList = document.querySelector(".orders-list")
let clientId = document.getElementById("clientId")
let userName = document.getElementById("userHeader")
let foodsForm = document.querySelector("#foodsForm")

async function getFoods() {
    let res = await axios.get("https://look-1-hm89.onrender.com/foods")
    if (res.data.status == 200) {
        let foods = res.data.data
        console.log(foods)

        for (const food of foods) {
            foodsSelect.innerHTML += `
                <option value="${food.foodId}">${food.food_name}</option>
            `
        }
    }
}


async function getUsers(id) {
    if (id == undefined) {
        let res = await axios.get("https://look-1-hm89.onrender.com/users")
        // console.log(res)

        if (res.data.status == 200) {
            let users = res.data.data

            for (const user of users) {
                customersList.innerHTML += `
                <li onclick="show_orders(${user.userId})" class="customer-item">
					<span class="customer-name">${user.username}</span>
					<a class="customer-phone" href="tel:${user.telephone}">${user.telephone}</a>
				</li>
            `
            }
        }
    }else{
        let res = await axios.get("https://look-1-hm89.onrender.com/users")
        
        if (res.data.status == 200) {
            let users = res.data.data

            for (const user of users) {
                if(user.userId == id){
                    return user.username
                }
            }
        }
    }


}


userAdd.addEventListener("submit", async (e) => {
    e.preventDefault()

    let res = await axios.post("https://look-1-hm89.onrender.com/users", {
        "username": usernameInput.value,
        "telephone": telephoneInput.value
    })

    console.log(res)
    if (res.data.status == 200) {
        getUsers()
    }
})


async function show_orders(id) {
    let res = await axios.get(`https://look-1-hm89.onrender.com/orders/${id}`)
    if (res.data.status == 200) {
        let foods = res.data.data

        ordersList.innerHTML = null
        for (const food of foods) {
            console.log(food)
            ordersList.innerHTML += `
                <li class="order-item">
					<img src="https://look-1-hm89.onrender.com${food.foods[0].food_img}">
					<div>
						<span class="order-name">${food.foods[0].food_name}</span>
						<span class="order-count">${food.count}</span>
					</div>
				</li>
            `
        }

        clientId.textContent = foods[0].userId
        userName.textContent = await getUsers(foods[0].userId)
        window.localStorage.setItem("userId", foods[0].userId)
    }
}


function addToCart(food_id) {
    console.log(food_id)
    let newOrder = {
        "userId" : window.localStorage.getItem("userId"),
        "foodId" : 0,
        "count" : foodsCount.value
    }

    foodsForm.addEventListener("submit", async (e)=>{
        e.preventDefault()

        let res = await axios.post("https://look-1-hm89.onrender.com/orders", )
    })
}



getFoods()
getUsers()