
const alllinks = document.querySelectorAll(".nav-link");
const allsections = document.querySelectorAll("section");

alllinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault()
    allsections.forEach((sec) => sec.classList.add("hidden"));
    document.getElementById(link.getAttribute("data-section")).classList.remove("hidden");
  });
});


 const recipes = document.getElementById("recipes-grid");
const categories = document.getElementById("categories-grid");
const areas = document.querySelector(".btns");
var allMeals = [];
let currentArea = "";
let currentCategory = "";


function displayMeals(meals) {
    allMeals = meals;
  recipes.innerHTML = "";
  if (!meals || meals.length === 0) {
    recipes.innerHTML = `
      <p class="text-gray-500 text-center col-span-full">
        No meals found
      </p>`;
    return
    ;
  }

  recipes.innerHTML = meals.map((meal) => `
    <div
      class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
      data-meal-id="${meal.id}"
    >
      <div class="relative h-48 overflow-hidden">
        <img
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src="${meal.thumbnail}"
          alt="${meal.name}"
          loading="lazy"
        />
        <div class="absolute bottom-3 left-3 flex gap-2">
          <span
            class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
          >
            ${meal.category }
          </span>
          <span
            class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
          >
            ${meal.area }
          </span>
        </div>
      </div>

      <div class="p-4">
        <h3
          class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
        >
          ${meal.name}
        </h3>

        <p class="text-xs text-gray-600 mb-3 line-clamp-2">
          Delicious recipe to try!
        </p>

        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.category }
          </span>
          <span class="font-semibold text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.area }
          </span>
        </div>
      </div>
    </div>

  `).join("");
}


async function loadRandomMeals() {
  try {
    const res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/random?count=25"
    );
    const data = await res.json();
    displayMeals(data.results);
  } catch (err) {
    recipes.innerHTML =
      "<p class='text-red-500'>Failed to load meals</p>";
  }
}

loadRandomMeals();


async function getMealCategory() {
  try {
    const res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/categories"
    );
    const data = await res.json();

    categories.innerHTML = "";

    data.results.forEach(cat => {
      categories.innerHTML += `
       <div class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group" data-category="${cat.name}" >
        <div class="flex items-center gap-2.5"> <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm" > 
        <img src="${cat.thumbnail}" class="w-5 h-5"> 
       </div>
        <div> 
        <h3 class="text-sm font-bold text-gray-900">${cat.name}</h3>
        </div>
         </div>
          </div>`;
    });
  } catch (err) {
    console.error(err);
  }
}

getMealCategory();

categories.addEventListener("click", async (e) => {
  const card = e.target.closest(".category-card");
  if (!card) return;

  currentCategory = card.dataset.category;

  const res = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${currentCategory}`
  );
  const data = await res.json();
  displayMeals(data.results);
});


async function loadAreas() {
  try {
    const res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/areas"
    );
    const data = await res.json();

    areas.innerHTML = "";

    data.results.forEach(area => {
      const btn = document.createElement("button");
      btn.textContent = area.name;
      btn.className =
        "px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200";

      btn.addEventListener("click", async () => {
        currentArea = area.name;

        const res = await fetch(
          `https://nutriplan-api.vercel.app/api/meals/filter?area=${currentArea}`
        );
        const data = await res.json();
        displayMeals(data.results);
      });

      areas.appendChild(btn);
    });
  } catch (err) {
    console.error(err);
  }
}

loadAreas();
const searchInput = document.getElementById("search-input");

// searchInput.addEventListener("input", function () {
//   var searchValue = searchInput.value.toLowerCase();
//   var resultHTML = "";

//   for (var i = 0; i < allMeals.length; i++) {
//     if (allMeals[i].name.toLowerCase().includes(searchValue) ||allMeals[i].category.toLowerCase().includes(searchValue) ||allMeals[i].area.toLowerCase().includes(searchValue)
//     ) {
//       resultHTML += `
// <div
//       class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
//       data-meal-id="${allMeals[i].id}"
//     >
//       <div class="relative h-48 overflow-hidden">
//         <img
//           class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//           src="${allMeals[i].thumbnail}"
//           alt="${allMeals[i].name}"
//           loading="lazy"
//         />
//         <div class="absolute bottom-3 left-3 flex gap-2">
//           <span
//             class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
//           >
//             ${allMeals[i].category}
//           </span>
//           <span
//             class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
//           >
//             ${allMeals[i].area }
//           </span>
//         </div>
//       </div>

//       <div class="p-4">
//         <h3
//           class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
//         >
//           ${allMeals[i].name}
//         </h3>

//         <p class="text-xs text-gray-600 mb-3 line-clamp-2">
//           Delicious recipe to try!
//         </p>

//         <div class="flex items-center justify-between text-xs">
//           <span class="font-semibold text-gray-900">
//             <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
//             ${allMeals[i].category}
//           </span>
//           <span class="font-semibold text-gray-500">
//             <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
//             ${allMeals[i].area}
//           </span>
//         </div>
//       </div>
//     </div>

//       `;
//     }
//   }

//   recipes.innerHTML = resultHTML;
// });


const allRecipesBtn = document.querySelector(".allR");
allRecipesBtn.addEventListener("click", () => {
  currentCategory = "";
  currentArea = "";
  searchInput.value = "";

  loadRandomMeals();
});



recipes.addEventListener("click", async function (e) {
  const card = e.target.closest(".recipe-card");
  if (!card) return;

  const mealId = card.dataset.mealId;


  document.getElementById("meal-details").classList.remove("hidden");


  allsections.forEach((sec) => {
    if (sec.id !== "meal-details") sec.classList.add("hidden");
  });

  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${mealId}`
    );
    const data = await res.json();

 
  } catch (err) {
    console.error("Failed to load meal details", err);
  }
});


const backBtn = document.getElementById("back-to-meals-btn");
backBtn.addEventListener("click", () => {
  document.getElementById("meal-details").classList.add("hidden");
  allsections.forEach((sec) => {
    if (sec.id !== "meal-details") sec.classList.remove("hidden");
  });
});

let searchTimer;

searchInput.addEventListener("input", function () {
  clearTimeout(searchTimer);

  searchTimer = setTimeout(async () => {
    const value = searchInput.value.trim();

    if (value === "") {
      loadRandomMeals();
      return;
    }

    if (value.length < 3) return;

    try {
      const res = await fetch(
        `https://nutriplan-api.vercel.app/api/meals/search?q=${value}`
      );
      const data = await res.json();
      displayMeals(data.results);
    } catch (err) {
      console.error(err);
    }
  }, 600);
});
