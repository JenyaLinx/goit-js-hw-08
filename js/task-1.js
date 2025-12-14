const categoriesLi = document.querySelector("#categories");
const categories = categoriesLi.querySelectorAll(".item");
console.log("Number of categories:", categories.length);
categories.forEach((category) => {
  const title = category.querySelector("h2").textContent;
  const elementsCount = category.querySelectorAll("li").length;
console.log(`Category: ${title}
Elements: ${elementsCount}`);
});
