// const productLink = document.querySelector(".product_link");
// const navbarlinksSubProduct = document.querySelector(
//   ".navbar__links-subProduct"
// );
// const companyLink = document.querySelector(".company_link");
// const navbarlinksSubCompany = document.querySelector(
//   ".navbar__links-subCompany"
// );
// const connectLink = document.querySelector(".connect_link");
// const navbarlinksSubConnect = document.querySelector(
//   ".navbar__links-subConnect"
// );
// const arrow = document.querySelector(".arrow");

// productLink.addEventListener("click", () => {
//   navbarlinksSubProduct.classList.toggle("open");
//   arrow.classList.toggle("open");
//   setTimeout(() => {
//     navbarlinksSubProduct.classList.remove("open");
//     arrow.classList.remove("open");
//   }, 2500);

//   if (
//     navbarlinksSubConnect.classList.contains("open") ||
//     navbarlinksSubCompany.classList.contains("open")
//   ) {
//     navbarlinksSubCompany.classList.remove("open");
//     navbarlinksSubConnect.classList.remove("open");
//   }
// });

// companyLink.addEventListener("click", () => {
//   navbarlinksSubCompany.classList.toggle("open");
//   setTimeout(() => {
//     navbarlinksSubCompany.classList.remove("open");
//     arrow.classList.remove("open");
//   }, 2500);
//   if (
//     navbarlinksSubProduct.classList.contains("open") ||
//     navbarlinksSubConnect.classList.contains("open")
//   ) {
//     navbarlinksSubConnect.classList.remove("open");
//     navbarlinksSubProduct.classList.remove("open");
//   }
// });

// connectLink.addEventListener("click", () => {
//   navbarlinksSubConnect.classList.toggle("open");
//   setTimeout(() => {
//     navbarlinksSubConnect.classList.remove("open");
//     arrow.classList.remove("open");
//   }, 2500);
//   if (
//     navbarlinksSubProduct.classList.contains("open") ||
//     navbarlinksSubCompany.classList.contains("open")
//   ) {
//     navbarlinksSubCompany.classList.remove("open");
//     navbarlinksSubProduct.classList.remove("open");
//   }
// });
const hamburgerBtn = document.querySelector(".hamburger__button");
const closeBtn = document.querySelector(".close__button");
const navbarLinks = document.querySelector(".navbar__links");
const menuConfig = [
  {
    link: ".product_link",
    submenu: ".navbar__links-subProduct",
    arrows: ".arrow-product",
  },
  {
    link: ".company_link",
    submenu: ".navbar__links-subCompany",
    arrows: ".arrow-company",
  },
  {
    link: ".connect_link",
    submenu: ".navbar__links-subConnect",
    arrows: ".arrow-connect",
  },
];

const menus = menuConfig.map(({ link, submenu, arrows }) => ({
  linkEl: document.querySelector(link),
  submenuEl: document.querySelector(submenu),
  arrowEls: document.querySelectorAll(arrows), // toutes les flèches light + dark
}));

function handleMenuClick(clickedMenu) {
  menus.forEach(({ submenuEl, arrowEls }) => {
    if (submenuEl === clickedMenu) {
      submenuEl.classList.toggle("open");
      arrowEls.forEach((arrow) => arrow.classList.toggle("open"));
    } else {
      submenuEl.classList.remove("open");
      arrowEls.forEach((arrow) => arrow.classList.remove("open"));
    }
  });
}

menus.forEach(({ linkEl, submenuEl }) => {
  if (linkEl && submenuEl) {
    linkEl.addEventListener("click", () => handleMenuClick(submenuEl));
  }
});

// Hamburger button

hamburgerBtn.addEventListener("click", () => {
  closeBtn.classList.add("active");
  hamburgerBtn.classList.add("clicked");
  navbarLinks.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  closeBtn.classList.remove("active");
  hamburgerBtn.classList.remove("clicked");
  navbarLinks.classList.remove("active");
});
