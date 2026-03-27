const nav_link = document.querySelectorAll("nav#navigation div");
const map = new Map([
    [nav_link[0], "Home"],
    [nav_link[1], "About"],
    [nav_link[2], "Projects"],
    [nav_link[3], "Experience"],
    [nav_link[4], "Contact"]
]);

nav_link.forEach(link => {
    const tooltip = document.createElement("span");
    tooltip.style.textAlign = "center";
    tooltip.style.position = "absolute";
    tooltip.style.bottom = "-30px";
    tooltip.style.left = "50%";
    tooltip.style.transform = "translateX(-50%)";
    tooltip.style.padding = "5px 10px";
    tooltip.style.borderRadius = "5px";
    tooltip.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
    tooltip.style.color = "white";
    tooltip.style.opacity = "0";
    tooltip.style.transition = "opacity 0.3s ease";
    tooltip.classList.add("tooltip");
    tooltip.textContent = map.get(link);
    link.appendChild(tooltip);

    link.addEventListener("mouseover", () => {
        tooltip.style.opacity = "1";
    });

    link.addEventListener("mouseout", () => {
        tooltip.style.opacity = "0";
    });
});


const body = document.body;

// Custom cursor
const embCursor1=document.querySelector(".emb-cursor1");
function isRealChrome() {
  return !!window.chrome && typeof window.chrome.loadTimes === "function";
}

if (isRealChrome()) {
  document.body.style.cursor = "none";
  document.addEventListener("mousemove", e => {
    embCursor1.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    mouse.x = e.x;
    mouse.y = e.y;
  });
}

const circleElement = document.querySelector('.cursor');
const mouse = { x: 0, y: 0 };
const previousMouse = { x: 0, y: 0 }
const circle = { x: 0, y: 0 };

let currentScale = 0;
let currentAngle = 0;


const speed = 0.17;

const tick = () => {
  circle.x += (mouse.x - circle.x) * speed;
  circle.y += (mouse.y - circle.y) * speed;
  const translateTransform = `translate(${circle.x - 2}px, ${circle.y - 2}px)`;
  const deltaMouseX = mouse.x - previousMouse.x;
  const deltaMouseY = mouse.y - previousMouse.y;
  previousMouse.x = mouse.x;
  previousMouse.y = mouse.y;
  const mouseVelocity = Math.min(Math.sqrt(deltaMouseX**2 + deltaMouseY**2) * 4, 150);
  const scaleValue = (mouseVelocity / 150) * 0.5;
  currentScale += (scaleValue - currentScale) * speed;
  const scaleTransform = `scale(${1 + currentScale}, ${1 - currentScale})`;
  const angle = Math.atan2(deltaMouseY, deltaMouseX) * 180 / Math.PI;
  if (mouseVelocity > 20) {
    currentAngle = angle;
  }
  const rotateTransform = `rotate(${currentAngle}deg)`;
  circleElement.style.transform = `${translateTransform} ${rotateTransform} ${scaleTransform}`;
  window.requestAnimationFrame(tick);
}
tick()
//End of custom cursor

// Meteor Shower
const meteorShower = document.querySelector('.meteor-shower');
(function () {
  const requestAnimationFrame =
    window.requestAnimationFrame ||
    window.webkitRequestAnimationFrame ||
    window.mozRequestAnimationFrame ||
    function (cb) { setTimeout(cb, 1000 / 60); };

  window.requestAnimationFrame = requestAnimationFrame;
})();

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;

canvas.width = width;
canvas.height = height;

function Star(x, y) {
  this.reset = () => {
    this.size = Math.random() * 2;
    this.speed = Math.random() * 0.1;
    this.x = width;
    this.y = Math.random() * height;
  };

  this.x = x;
  this.y = y;
  this.size = Math.random() * 2;
  this.speed = Math.random() * 0.1;

  this.update = () => {
    this.x -= this.speed;
    if (this.x < 0) this.reset();
    else ctx.fillRect(this.x, this.y, this.size, this.size);
  };
}

function ShootingStar() {
  this.reset = () => {
    this.x = Math.random() * width;
    this.y = 0;
    this.len = Math.random() * 80 + 10;
    this.speed = Math.random() * 10 + 6;
    this.size = Math.random() + 0.1;
    this.wait = Date.now() + Math.random() * 3000 + 500;
    this.active = false;
  };

  this.reset();

  this.update = () => {
    if (!this.active) {
      if (Date.now() > this.wait) this.active = true;
      return;
    }

    this.x -= this.speed;
    this.y += this.speed;

    if (this.x < 0 || this.y > height) {
      this.reset();
      return;
    }

    ctx.lineWidth = this.size;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + this.len, this.y - this.len);
    ctx.stroke();
  };
}

const entities = [];

for (let i = 0; i < height; i++) {
  entities.push(new Star(Math.random() * width, Math.random() * height));
}

entities.push(new ShootingStar());
entities.push(new ShootingStar());

function animate() {
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#ffffff";

  for (let e of entities) e.update();

  requestAnimationFrame(animate);
}

animate();

// Set list colors
const scrollItems = document.querySelectorAll("#scrollList li");
const colors=["orangered","orange","yellow","greenyellow","cyan","white","skyblue"];
scrollItems.forEach((item,i) => {
    const color = colors[i % colors.length];
    item.style.color = color;
});

const list = document.getElementById("scrollList");
const listItem = document.querySelector(".listItem");
const listItemHeight = listItem.getBoundingClientRect().height;
console.log(listItemHeight);
list.style.height = listItemHeight * 1.1  + "px";


list.addEventListener("wheel", (e) => {
  e.preventDefault();
  let deltaY = e.deltaY;
  list.scrollTop += deltaY * 0.5;
},{passive:false});



// Tech Stack
const tech_stack={
  "HTML":"https://icons.iconarchive.com/icons/cornmanthe3rd/plex/512/Other-html-5-icon.png",
  "CSS":"https://images.icon-icons.com/844/PNG/512/CSS3_icon-icons.com_67069.png",
  "Javascript":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf-DW_HRN0h9p0HU7tkiKE4PiuryqmVH6X9w&s",
  "Tailwind CSS":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcoZsMBFkU9ArhUL_HlgeESChICNA1cZcIZg&s",
  "Python":"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/2048px-Python-logo-notext.svg.png",
  "Java":"https://img.icons8.com/color/512/java-coffee-cup-logo--v2.png",
  "MySQL":"https://cdn-icons-png.freepik.com/512/17265/17265861.png",
  "Git":"https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png",
  "Colab":"https://avatars.githubusercontent.com/u/33467679?s=280&v=4",
  "C Language":"https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/C_Programming_Language.svg/500px-C_Programming_Language.svg.png",
  "Express JS":"https://www.pngfind.com/pngs/m/136-1363736_express-js-icon-png-transparent-png.png",
  "Node JS":"https://www.svgrepo.com/show/303360/nodejs-logo.svg",
  "Supabase":"https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/4/supabase-icon-kpjasdqlnu8exakst6f44r.png/supabase-icon-5uqgeeqeknngv9las8zeef.png?_a=DATAiZAAZAA0",
}


const tech_container = document.getElementById("carousel");
Object.entries(tech_stack).forEach(([tech,url]) => {
  const card = document.createElement("div");
  card.className = "card tech";

  const img = document.createElement("img");
  img.src = url;
  img.alt = tech;
  const span = document.createElement("span");
  span.textContent = tech;

  card.appendChild(img);
  card.appendChild(span);
  tech_container.appendChild(card);
});

const techCards = document.querySelectorAll(".tech");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 1
  }
);

techCards.forEach((card, i) => {
  observer.observe(card);
});


