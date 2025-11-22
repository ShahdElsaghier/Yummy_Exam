// ===== NAVBAR OPEN/CLOSE =====
let openBtn = document.getElementById("openNav");
let closeBtn = document.getElementById("closeNav");
let overlay = document.getElementById("overlay");
let mainMenu = document.getElementById("mainMenu");
let sideNav = document.getElementById("sideNav");

openBtn.addEventListener("click", () => {
    mainMenu.classList.add("show");
    overlay.style.opacity = "1";
    overlay.style.visibility = "visible";
    sideNav.style.transform = "translateX(350px)";
    document.getElementById("content").style.paddingLeft = "470px";
});

closeBtn.addEventListener("click", () => {
    mainMenu.classList.remove("show");
    overlay.style.opacity = "0";
    overlay.style.visibility = "hidden";
    sideNav.style.transform = "translateX(0)";
    document.getElementById("content").style.paddingLeft = "120px";
});
overlay.addEventListener("click", () => closeBtn.click());

// ===== HOME MEALS =====
async function loadHome() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let data = await res.json();
    displayMeals(data.meals);
}
loadHome();

function displayMeals(meals) {
    if (!meals) { document.getElementById("content").innerHTML = "<p>No results found.</p>"; return; }
    let html = `<div class="grid">`;
    meals.forEach(meal => {
        html += `
        <div class="meal-card" onclick="mealDetails('${meal.idMeal}')">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="meal-overlay">${meal.strMeal}</div>
        </div>`;
    });
    html += `</div>`;
    document.getElementById("content").innerHTML = html;
}

// ===== MEAL DETAILS =====
async function mealDetails(id) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    let m = data.meals[0];
    let ingredients = [];
    for (let i=1;i<=20;i++) if(m[`strIngredient${i}`]) ingredients.push(`${m[`strIngredient${i}`]} - ${m[`strMeasure${i}`]}`);

    document.getElementById("content").innerHTML = `
    <div class="meal-detail">
        <div class="meal-detail-left">
            <img src="${m.strMealThumb}" alt="${m.strMeal}">
            <h2>${m.strMeal}</h2>
        </div>
        <div class="meal-detail-right">
            <h3>Instructions:</h3>
            <p>${m.strInstructions}</p>
            <h3>Area: <span>${m.strArea}</span></h3>
            <h3>Category: <span>${m.strCategory}</span></h3>
            <h3>Ingredients:</h3>
            <div>${ingredients.map(i=>`<span class="ingredients-box ingredients">${i}</span>`).join('')}</div>
            <h3>Tags:</h3>
            <div>${m.strTags ? m.strTags.split(',').map(t=>`<span class="ingredients-box tags">${t}</span>`).join('') : ''}</div>
            ${m.strSource ? `<p><a href="${m.strSource}" target="_blank"><span class="ingredients-box source">Source Link</span></a></p>` : ''}
            ${m.strYoutube ? `<p><a href="${m.strYoutube}" target="_blank"><span class="ingredients-box youtube">YouTube Link</span></a></p>` : ''}
        </div>
    </div>`;
}

// ===== SEARCH =====
document.querySelector(`[data-target="search"]`).addEventListener("click", () => {
    closeBtn.click();
    document.getElementById("content").innerHTML = `
        <div class="search-box">
            <input id="searchName" type="text" placeholder="Search by name...">
            <input id="searchLetter" type="text" maxlength="1" placeholder="Search by first letter...">
        </div>
        <div id="searchResults" class="grid"></div>
    `;
    document.getElementById("searchName").addEventListener("keyup", searchByName);
    document.getElementById("searchLetter").addEventListener("keyup", searchByFirstLetter);
});
async function searchByName() {
    let term = document.getElementById("searchName").value.trim();
    if(!term){ document.getElementById("searchResults").innerHTML=""; return; }
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
    let data = await res.json();
    displaySearchResults(data.meals);
}
async function searchByFirstLetter() {
    let letter = document.getElementById("searchLetter").value.trim();
    if(!letter){ document.getElementById("searchResults").innerHTML=""; return; }
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();
    displaySearchResults(data.meals);
}
function displaySearchResults(meals){
    let container=document.getElementById("searchResults");
    if(!meals){ container.innerHTML="<p>No results found.</p>"; return; }
    let html="";
    meals.forEach(meal=>{
        html += `<div class="meal-card" onclick="mealDetails('${meal.idMeal}')">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <div class="meal-overlay">${meal.strMeal}</div>
                 </div>`;
    });
    container.innerHTML=html;
}

// ===== AREA =====
document.querySelector(`[data-target="area"]`).addEventListener("click", async ()=>{
    closeBtn.click();
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data=await res.json();
    let html=`<div class="grid">`;
    data.meals.forEach(area=>{
        html += `<div class="meal-card" onclick="filterByArea('${area.strArea}')">
                    <i class="fa-solid fa-house-laptop" style="font-size:60px;color:white;"></i>
                    <div class="meal-overlay">${area.strArea}</div>
                 </div>`;
    });
    html += `</div>`;
    document.getElementById("content").innerHTML=html;
});
async function filterByArea(area){
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data=await res.json();
    displayMeals(data.meals);
}

// ===== INGREDIENTS =====
document.querySelector(`[data-target="ingredients"]`).addEventListener("click", async ()=>{
    closeBtn.click();
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data=await res.json();
    let html=`<div class="grid">`;
    data.meals.slice(0,40).forEach(ing=>{
        html += `<div class="meal-card" onclick="filterByIngredient('${ing.strIngredient}')">
                    <i class="fa-solid fa-drumstick-bite" style="font-size:60px;color:white;"></i>
                    <div class="meal-overlay">${ing.strIngredient}</div>
                 </div>`;
    });
    html += `</div>`;
    document.getElementById("content").innerHTML=html;
});
async function filterByIngredient(ingredient){
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
    let data=await res.json();
    displayMeals(data.meals);
}

// ===== CATEGORIES =====
document.querySelector(`[data-target="categories"]`).addEventListener("click", async ()=>{
    closeBtn.click();
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let data=await res.json();
    let html=`<div class="grid">`;
    data.categories.forEach(cat=>{
        html += `<div class="meal-card" onclick="filterByCategory('${cat.strCategory}')">
                    <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">
                    <div class="meal-overlay">${cat.strCategory}</div>
                 </div>`;
    });
    html += `</div>`;
    document.getElementById("content").innerHTML=html;
});
async function filterByCategory(category){
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    let data=await res.json();
    displayMeals(data.meals);
}

// ===== CONTACT =====
document.querySelector(`[data-target="contact"]`).addEventListener("click", ()=>{
    closeBtn.click();
    document.getElementById("content").innerHTML=`
        <div class="contact-box">
            <h2>Contact Us</h2>
            <input type="text" id="name" placeholder="Name"><span id="nameError" class="error-msg"></span>
            <input type="email" id="email" placeholder="Email"><span id="emailError" class="error-msg"></span>
            <input type="text" id="phone" placeholder="Phone"><span id="phoneError" class="error-msg"></span>
            <input type="text" id="age" placeholder="Age"><span id="ageError" class="error-msg"></span>
            <input type="password" id="pass" placeholder="Password"><span id="passError" class="error-msg"></span>
            <button id="sendBtn" disabled>Send</button>
        </div>
    `;
    initContactValidation();
});

// ===== CONTACT VALIDATION =====
function initContactValidation(){
    const regex={
        name:/^[A-Za-z\s]{3,}$/,
        email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone:/^[0-9]{10,15}$/,
        age:/^[1-9][0-9]?$/,
        pass:/^[A-Za-z0-9!@#$%^&*]{6,}$/
    };
    const errors={
        name:"Enter a valid name",
        email:"Enter a valid email",
        phone:"Enter a valid phone number",
        age:"Enter a valid age",
        pass:"Password must be 6+ chars"
    };
    const inputs = ["name","email","phone","age","pass"];
    inputs.forEach(id=>{
        const input = document.getElementById(id);
        input.addEventListener("input",()=>{
            const errorEl = document.getElementById(id+"Error");
            if(regex[id].test(input.value)) errorEl.textContent="";
            else errorEl.textContent = errors[id];
            checkAllValid();
        });
    });
    const sendBtn=document.getElementById("sendBtn");
    function checkAllValid(){
        const allValid=inputs.every(id=>regex[id].test(document.getElementById(id).value));
        sendBtn.disabled = !allValid;
    }
    sendBtn.addEventListener("click", ()=>alert("Message sent successfully!"));
}