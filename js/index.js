document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("myNav");
  const openBtn = document.getElementById("openMenuBtn");
  const closeBtn = document.getElementById("closeMenuBtn");
  const body = document.body;

  openBtn.addEventListener("click", () => {
    nav.style.height = "100%";
    body.classList.add("menu-open");
  });

  closeBtn.addEventListener("click", () => {
    nav.style.height = "0%";
    body.classList.remove("menu-open");
  });
});

const share = document.querySelector("#share");

if (share) {
  share.addEventListener("click", shareOnViber);

  share.addEventListener("click", (e) => {
    e.preventDefault();
  });

  share.onmouseover = function () {
    mouseOver();
  };
  share.onmouseout = function () {
    mouseOut();
  };
  function mouseOver() {
    buttons.classList.toggle("active");
  }
}
const buttons = document.querySelector("#buttons");

function mouseOut() {
  // buttons.classList.toggle('active');
}

function shareOnViber() {
  var text = "Look at this: ";
  var url = encodeURIComponent(text + " " + window.location.href);
  window.location.href = "viber://forward?text=" + url;
}

if (document.querySelector("#example-app__swiper")) {
  const swiper = new Swiper("#example-app__swiper", {
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
  });
}

const cookieSettingsLinks = document.querySelectorAll("[data-cookie-settings]");

cookieSettingsLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (window.Cookiebot) {
      window.Cookiebot.renew();
    }
  });
});
