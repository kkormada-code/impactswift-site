const programmeTopics = {
  "Life Sciences & Medicine": [
    "Analyzing malaria prevention strategies in Ghana",
    "Outbreak management for Lassa fever",
  ],
  "Business": [
    "Paystack market expansion strategies",
    "Shoprite’s withdrawal from Nigeria",
  ],
  "Marketing": [
    "Social media marketing effectiveness - Dangote Cement",
    "MTN Ghana brand loyalty analysis",
  ]
};

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function updateTopics() {
  const programme = document.getElementById("programmeSelect").value;
  const search = document.getElementById("searchBox").value.toLowerCase();
  const list = document.getElementById("topicsList");
  list.innerHTML = "";

  if (!programme) return;

  const topics = programmeTopics[programme] || [];
  const filtered = topics.filter(topic => topic.toLowerCase().includes(search));

  if (filtered.length === 0) {
    list.innerHTML = "<li>No matching topics found.</li>";
    return;
  }

  filtered.forEach(topic => {
    const li = document.createElement("li");
    li.textContent = topic;
    list.appendChild(li);
  });
}

window.onload = () => {
  const select = document.getElementById("programmeSelect");
  for (let p in programmeTopics) {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    select.appendChild(opt);
  }
  updateTopics();

  document.getElementById("year").textContent = new Date().getFullYear();
};

function submitForm(e) {
  e.preventDefault();
  alert("Thanks! We'll be in touch shortly.");
}
