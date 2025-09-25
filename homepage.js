import { auth, db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// 🔹 Show user’s name in navbar
auth.onAuthStateChanged(async (user) => {
  if (user) {
    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      document.getElementById("profileName").textContent = snap.data().name;
    } else {
      document.getElementById("profileName").textContent = user.email;
    }
  } else {
    window.location.href = "index.html"; // if logged out, back to login
  }
});

// 🔹 Dynamic card data
const cardData = {
  after10: [
    {
      title: "MPC",
      img: "https://t3.ftcdn.net/jpg/04/19/71/68/360_F_419716847_vh7T1Wq8JZpV4KgD4R24rN4J8X8EdXgA.jpg",
      desc: "Mathematics, Physics & Chemistry for engineers.",
      link: "roadmap.html?path=mpc"
    },
    {
      title: "BiPC",
      img: "https://i0.wp.com/bioexplorer.net/wp-content/uploads/2017/06/Microscope.jpg",
      desc: "Biology, Physics & Chemistry for medicine.",
      link: "roadmap.html?path=bipc"
    },
    {
      title: "MEC",
      img: "https://www.shutterstock.com/image-vector/business-finance-icon-set-260nw-142081283.jpg",
      desc: "Grow in business and commerce.",
      link: "roadmap.html?path=mec"
    },
    {
      title: "CEC",
      img: "https://cdn-icons-png.flaticon.com/512/3135/3135673.png",
      desc: "Think creatively and explore arts.",
      link: "roadmap.html?path=cec"
    }
  ],
  after12: [
    { title: "Engineering", img: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png", desc: "Build future tech.", link: "roadmap.html?path=engg" },
    { title: "Medicine", img: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png", desc: "Serve in healthcare.", link: "roadmap.html?path=med" }
  ],
  upskilling: [
    { title: "Coding", img: "https://cdn-icons-png.flaticon.com/512/2721/2721299.png", desc: "Boost your programming skills.", link: "roadmap.html?path=coding" }
  ],
  exam: [
    { title: "JEE", img: "https://cdn-icons-png.flaticon.com/512/2906/2906274.png", desc: "Crack engineering entrance.", link: "roadmap.html?path=jee" }
  ]
};

// 🔹 Render cards
const container = document.getElementById("cardsContainer");
const buttons = document.querySelectorAll(".scroll-tabs button");

function renderCards(category) {
  container.innerHTML = "";
  cardData[category].forEach(c => {
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `
      <img src="${c.img}" alt="${c.title}">
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <button onclick="location.href='${c.link}'">View Roadmap</button>
    `;
    container.appendChild(card);
  });
}

// Default: after10
renderCards("after10");

// Tab click handler
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    renderCards(btn.dataset.category);
  });
});
