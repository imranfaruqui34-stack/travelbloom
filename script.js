const data = [
  {
    name: "Sydney",
    desc: "Beautiful city",
    img: "https://picsum.photos/300/200?random=1"
  },
  {
    name: "Rio",
    desc: "Famous statue",
    img: "https://picsum.photos/300/200?random=2"
  },
  {
    name: "Maldives",
    desc: "Beach paradise",
    img: "https://picsum.photos/300/200?random=3"
  }
];

function search() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let results = document.getElementById("results");

  results.innerHTML = "";

  let filtered = data.filter(place =>
    place.name.toLowerCase().includes(input)
  );

  filtered.forEach(place => {
    let div = document.createElement("div");
    div.classList.add("result-card");

    div.innerHTML = `
      <img src="${place.img}">
      <h3>${place.name}</h3>
      <p>${place.desc}</p>
    `;

    results.appendChild(div);
  });
}

function clearSearch() {
  document.getElementById("results").innerHTML = "";
  document.getElementById("searchInput").value = "";
}