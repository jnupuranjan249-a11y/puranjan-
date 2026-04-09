const mealDB = () => {
    document.getElementById("food_button").addEventListener
    ("click", () => {
        let foodId = document.getElementById("food_id");
        let foodName = foodId.value;
        foodId.value = " ";
         
    let uri = `https://www.themealdb.com/api/json/v1/1/search.php?s=${foodName}`;
    fetch(uri)
    .then(res => res.json())
    .then(data => getFoods(data.meals));

    });
    


   
};


const getFoods = foods => {
    let mainDiv = document.getElementById("main_div");
    mainDiv.textContent = " ";
    for(let food of foods){
        let div = document.createElement("div");
        
        div.classList.add("col")
       div.innerHTML = `
    <div class="card h-100 shadow">
        <img src="${food.strMealThumb}" class="card-img-top" alt="">
        <div class="card-body">
            <h5 class="card-title">${food.strMeal}</h5>

            <p><b>Category:</b> ${food.strCategory}</p>
            <p><b>Area:</b> ${food.strArea}</p>
            <p><b>Tags:</b> ${food.strTags || "N/A"}</p>

            <p class="card-text">
                ${food.strInstructions.slice(0, 150)}...
            </p>

            <a href="${food.strYoutube}" target="_blank" class="btn btn-danger">
                Watch Recipe
            </a>
        </div>
    </div>
 `;
        mainDiv.appendChild(div);
    }
   
    
    console.log(foods);

};


mealDB();

