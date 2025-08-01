// ======================= PRODUCTS DATA =======================

let products = [
  {
    id: 1,
    image: "Image/Shirt 1.png",
    title: "Shirt 1",
    description: "Enjoy the crispy chiken fillet in a soft bun with spicy mayo and our signature sauce",
    price: 799,
    category: "Shirts",
    rating: 2,
  },
  {
    id: 2,
    image: "Image/Jeans 1.png",
    title: "Jeans 1",
    description: "Aromatic arabian rice with 6 pacs of hot shots with KFC famous vietnamese sauce",
    price: 999,
    category: "Jeans",
    rating: 1,
  },
  {
    id: 3,
    image: "Image/Shirt 2.png",
    title: "Shirt 2",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 999,
    category: "Shirts",
    rating: 4,
  },
  {
    id: 4,
    image: "Image/Jeans 2.png",
    title: "Jeans 2",
    description: "Enjoy the crispy chiken fillet in a soft bun with spicy mayo and our signature sauce",
    price: 1199,
    category: "Jeans",
    rating: 5,
  },
  {
    id: 5,
    image: "Image/T-Shirt 1.png",
    title: "T-Shirt 1",
    description: "Aromatic arabian rice with 6 pacs of hot shots with KFC famous vietnamese sauce",
    price: 599,
    category: "T-Shirts",
    rating: 3,
  },
  {
    id: 6,
    image: "Image/Trouser 1.png",
    title: "Trouser 1",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 899,
    category: "Trousers",
    rating: 4,
  },
  {
    id: 7,
    image: "Image/Shoe 1.png",
    title: "Shoes 1",
    description: "Enjoy the crispy chiken fillet in a soft bun with spicy mayo and our signature sauce",
    price: 899,
    category: "Shoes",
    rating: 3,
  },
  {
    id: 8,
    image: "Image/T-Shirt 2.png",
    title: "T-Shirt 2",
    description: "Aromatic arabian rice with 6 pacs of hot shots with KFC famous vietnamese sauce",
    price: 699,
    category: "T-Shirts",
    rating: 4,
  },
  {
    id: 9,
    image: "Image/Trouser 2.png",
    title: "Trouser 2",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 499,
    category: "Trousers",
    rating: 5,
  },
  {
    id:10,
    image: "Image/Shoe 2.png",
    title: "Shoes 2",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 1299,
    category: "Shoes",
    rating: 5,
  }
];

// ======================= Find Categories in Data =======================

let category = []
products.forEach(product => {
  
  if (!category.includes(product.category)) {
    category.push(product.category)
  }
  
})

// ======================= MAP CATEGORIES =======================

let mapCategTxt = () => {

  category.forEach(categ => {
    
    let categCards = document.getElementById("categCards")
    categCards.innerHTML +=
    `
    <div class="flex flex-row space-y-3">
      <div><input type="checkbox" onchange="filterCategory('${categ}', this.checked)" class="checkCateg w-4 h-4 hover:cursor-pointer"></div>
      <label class="pl-2 hover:cursor-pointer">${categ}</label>
    </div>
    `
  })
}
mapCategTxt()

// ======================= Find Selected Category =======================

let selectedCateg = []
let checked = false

let filterCategory = (category , isChecked) => {

  if (isChecked) {
    selectedCateg.push(category)
    checked = true
  }
  else {
    selectedCateg = selectedCateg.filter((cat) => cat !== category);
  }

  console.log("selectedCategory -->", selectedCateg);
  mapProdCards();
}

// ======================= Get Filter Product =======================

let getFilterProd = (data , selectedCategory , selectedRating , selectedRange) => {

  let filtProducts = data;

  // Filter by category
  if (selectedCateg.length) {

    filtProducts = filtProducts.filter((product) => {
      return selectedCategory.includes(product.category)
    })

  }
  
  // Filter by rating
  if (selectedRat) {

    filtProducts = filtProducts.filter((product) => {
      return product.rating === selectedRating
    })
  
  }
  
  // Filter by Range
  if (selectedRange) {

    filtProducts = filtProducts.filter((product) => {
      return product.price <= selectedRange
    });

  }

  return filtProducts
}

// ======================= MAP RATINGS =======================

let selectedRat = ""

let ratingCards = document.getElementById("ratingCards")
let mapRating = () => {

  let ratingArr = [5 , 4 , 3 , 2 , 1]

  ratingCards.innerHTML = ratingArr
  .map((rat) =>
    `
    <div class=" h-8 flex flex-row cursor-pointer items-center" onclick= "filterRating(${rat})">

    ${Array(5).fill()
      .map((_ , i) => 
      `<i class="fa-solid fa-star text-[14px] pr-5
        ${i < rat ? "text-yellow-400" : "text-gray-300"}
        ${rat === selectedRat ? "!text-[#e85151]" : ""}
      "></i>`
      )
      .join("")

    }
      <p class="flex items-end font-extralight pl-1 text-gray-300">${rat === 5 ? "5.0" : rat.toFixed(1) + " +"}</p>
    </div>
    `
  )
  .join("")

} 
mapRating()

// ======================= Get Filter Rating =======================

let filterRating = (rating) => {
  
  selectedRat = selectedRat === rating ? "" : rating
  console.log("selectedRating => " , selectedRat);

  mapRating()
  mapProdCards()
}

// ======================= Find Min|Max Value =======================

let findPriceRange = () => {

  let min = products[0].price
  let max = 0

  products.forEach(product => {
    if (product.price < min) min = product.price;
    if (product.price > max) max = product.price;
  })

  return {min , max} 

}
let priceRange = findPriceRange()

// ======================= Map Min|Max Value =======================

let slider      = document.getElementById("priceSlider")
let minValue    = document.getElementById("minValue")
let maxValue    = document.getElementById("maxValue")
let productCont = document.getElementById("prodCards")

minValue.textContent = priceRange.min
maxValue.textContent = priceRange.max

slider.min = priceRange.min
slider.max = priceRange.max

slider.value = priceRange.max

slider.addEventListener("input", () => {

  let selected = Number(slider.value)
  maxValue.textContent = selected
  

  // Find lower or equal price manually
  let targetPrice = 0;
  products.forEach(product => {
    product.price <= selected && product.price > targetPrice ? targetPrice = product.price : ""
  });

  // Set Max Value
  maxValue.textContent = targetPrice

  // Filter matched products
  let matched = [];
  products.forEach(product => {
    product.price <= targetPrice ? matched.push(product) : ""
  })

  // Render cards
  productCont.innerHTML = "";
  matched.forEach(prod => {

    productCont.innerHTML +=
    `
    <div class="col-span-3 bg-[#5b7b7a] rounded-2xl hover:cursor-pointer">

          <div>
              <img src="${prod.image}" class="object-cover rounded-t-2xl z-[1] opacity-90 hover:opacity-100 transition-opacity w-full h-[250px]">
          </div>
          <div class="bg-[#5b7b7a] text-white px-3 py-3 rounded-b-2xl">
              <p class="font-medium text-[25px]">${prod.title}</p>
                <p class="text-yellow-400 text-[32px] h-9 flex flex-row gap-2  items-center">
                ${
                  Array(5).fill()
                  .map((_ , i) => 
                    `
                    <i class="fa-solid fa-star text-[14px]
                    ${
                      i < prod.rating ? "text-yellow-400" : "text-gray-300"
                    }
                    "></i>                    
                    `
                  )
                  .join("")
                }                
                <span class="text-white text-[15px] flex items-center mt-1">(${prod.rating})</span>
                </p>
              <p class="pb-2 max-h-24 overflow-auto">${prod.description}</p>
              <div class="flex justify-between items-center">
                  <p class="text-[20px] hover:text-gray-300">$${prod.price}</p>
                  <p><i class="fa-solid fa-cart-shopping text-white hover:text-gray-300"></i></p>
              </div>
          </div>

      </div>
    `

  })
  mapProdCards()

})

// ======================= MAP PRODUCT CARDS =======================

let mapProdCards = () => {

  let selectedRang = Number(slider.value);
  let visibProducts = getFilterProd(products , selectedCateg , selectedRat , selectedRang)

  let cardDiv = document.getElementById("prodCards")
  cardDiv.innerHTML = visibProducts
  .map((prod) =>
    `
      <div class="col-span-3 bg-[#5b7b7a] rounded-2xl hover:cursor-pointer">

          <div>
              <img src="${prod.image}" class="bg-white object-cover rounded-t-2xl z-[1] opacity-92 hover:opacity-98 transition-opacity w-full h-[250px]">
          </div>
          <div class="bg-[#5b7b7a] text-white px-3 py-3 rounded-b-2xl">
              <p class="font-medium text-[25px]">${prod.title}</p>
                <p class="text-yellow-400 text-[32px] h-9 flex flex-row gap-2  items-center">
                ${
                  Array(5).fill()
                  .map((_ , i) => 
                    `
                    <i class="fa-solid fa-star text-[14px]
                    ${
                      i < prod.rating ? "text-yellow-400" : "text-gray-300"
                    }
                    "></i>                    
                    `
                  )
                  .join("")
                }                
                <span class="text-white text-[15px] flex items-center mt-1">(${prod.rating})</span>
                </p>
              <p class="pb-2 max-h-24 overflow-auto">${prod.description}</p>
              <div class="flex justify-between items-center">
                  <p class="text-[20px] hover:text-gray-300">$${prod.price}</p>
                  <p><i class="fa-solid fa-cart-shopping text-white hover:text-gray-300"></i></p>
              </div>
          </div>

      </div>
    `
  )
  .join("")
}
mapProdCards()