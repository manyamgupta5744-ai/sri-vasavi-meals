const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const menuContent = {
  specials: [["Chef's Specials", "House favourites", [["Paneer Tikka", "₹260"], ["Malai Paneer Tikka", "₹280"], ["Haryali Paneer Tikka", "₹280"]]]],
  biryani: [
    ["Vegetable Biryani", "Biryani", [["Veg Biryani", "₹199"], ["Baby Corn Biryani", "₹220"], ["Mix Veg Biryani", "₹249"], ["Veg Mughlai Biryani", "₹279"]]],
    ["Paneer & Mushroom", "Biryani", [["Paneer Biryani", "₹240"], ["Mushroom Biryani", "₹230"], ["Kaju Paneer Biryani", "₹260"], ["Mushroom Kaju Biryani", "₹260"], ["Paneer Dil Khush Biryani", "₹280"]]],
    ["Sri Vasavi Specials", "Biryani", [["Sri Vasavi Special Biryani", "₹299"], ["Kaju Biryani", "₹240"], ["Spl. Kaju Biryani", "₹260"], ["Spl. Kaju Paneer Biryani", "₹270"], ["Spl. Mushroom Biryani", "₹250"], ["Spl. Mushroom Kaju Biryani", "₹260"], ["Paneer Tikka Biryani", "₹320"], ["Mushroom Tikka Biryani", "₹300"]]]
  ],
  starters: [
    ["Paneer", "Starters", [["Chilli Paneer", "₹230"], ["Paneer 65", "₹220"], ["Paneer Schezwan", "₹250"], ["Paneer Popcorn", "₹230"], ["Dragon Paneer", "₹249"], ["Finger Paneer", "₹249"], ["Hong Kong Paneer", "₹249"]]],
    ["Vegetable & Corn", "Starters", [["Chilli Baby Corn", "₹220"], ["Veg Manchurian", "₹189"], ["Baby Corn Manchurian", "₹220"]]],
    ["Mushroom", "Starters", [["Mushroom Manchurian", "₹220"], ["Mushroom Pepper", "₹249"]]]
  ],
  breads: [["Breads", "Fresh from the oven", [["Butter Naan", "₹60"], ["Plain Naan", "₹45"], ["Roti", "₹40"], ["Butter Roti", "₹50"], ["Masala Kulcha", "₹60"], ["Paneer Kulcha", "₹90"], ["Aloo Paratha", "₹80"]]]],
  curries: [
    ["Curries", "Vegetarian", [["Paneer Butter Masala", "₹260"], ["Kadai Paneer", "₹260"], ["Mushroom Masala", "₹240"], ["Kaju Paneer", "₹280"], ["Kaju Tomato", "₹260"], ["Kaju Masala", "₹250"]]],
    ["House Favourites", "Vegetarian", [["Paneer Chatpata Poori", "₹230"], ["Veg Chatpata", "₹200"], ["Mushroom Do Pyaza", "₹240"], ["Paneer Kofta", "₹280"], ["Meethi Chaman Curry", "₹250"]]]
  ],
  soups: [["Soups", "Freshly prepared", [["Veg Hot & Sour Soup", "₹120"], ["Veg Sweet Corn Soup", "₹130"], ["Veg Manchow Soup", "₹140"], ["Mushroom Cream Soup", "₹140"], ["Veg Clear Soup", "₹120"]]]],
  rice: [["Fried Rice", "Wok tossed", [["Veg Fried Rice", "₹200"], ["Paneer Fried Rice", "₹240"], ["Mushroom Fried Rice", "₹230"], ["Kaju Fried Rice", "₹250"], ["Mix Veg Fried Rice", "₹260"], ["Veg Schezwan Fried Rice", "₹240"], ["Jeera Rice", "₹180"]]]],
  noodles: [["Noodles", "Wok tossed", [["Veg Noodles", "₹200"], ["Paneer Noodles", "₹240"], ["Mushroom Noodles", "₹230"], ["Mix Veg Noodles", "₹260"], ["Veg Schezwan Noodles", "₹240"]]]]
};

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const grid = document.querySelector("#menu-grid");
    grid.innerHTML = menuContent[tab.dataset.category].map(([title, description, items]) => `
      <article class="menu-list-card">
        <div class="menu-list-heading"><h3>${title}</h3><span>${description}</span></div>
        <div class="menu-items">${items.map(([name, price]) => `<div class="menu-item"><span>${name}</span><strong>${price}</strong></div>`).join("")}</div>
      </article>
    `).join("");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector(".tab.active").click();