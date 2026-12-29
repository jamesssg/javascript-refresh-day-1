const name = "James";
const city  = "Brisbane";
let goal = "junior web developer";
let practiceHours = 3;

//console.log(`${name} practises ${practiceHours} hours a day.`);
console.log(`${name} lives in ${city} and wants to become a ${goal}`);

const hoursPerDay  = 3;
const daysPerWeek  = 5;
const hoursPerWeek  = hoursPerDay * daysPerWeek;
const totalHours  = hoursPerWeek * 12;

console.log(`I will practise ${hoursPerWeek} hours a week, which is ${totalHours} hours in 12 weeks.`);

function calculatePracticeHours(hoursPerDay, daysPerWeek, weeks) {
  return hoursPerDay * daysPerWeek * weeks;
}

const plannedHours = calculatePracticeHours(3,5,12);
console.log(`My function calculated ${plannedHours} planned practice hours.`);


if (plannedHours >= 100) {
  console.log("This is a strong practice plan.");
} else {
  console.log("I need to add more practice time.");
}

const skills = ["JavaScript","HTML","CSS"];

skills.push("Git");
console.log(`I am learning ${skills.length} skills.`);
console.log(`My first skill is ${skills[0]}.`);

for (const skill of skills) {
  console.log(`I am learning ${skill}.`);
}

const profile  = {
  name: "James",
  city: "Brisbane",
  job: "junior web developer",
  hoursPerDay: 3
};

console.log(`${profile.name} from ${profile.city} practises ${profile.hoursPerDay} hours a day to become a ${profile.job}.`);

const heading = document.querySelector("#heading");
heading.textContent = "James is learning JavaScript";

const message = document.querySelector("#message");
message.textContent = "Day 1: variables, functions, arrays, objects, and now the DOM.";

let applications = 0;

const countText = document.querySelector("#count");
const summaryText = document.querySelector("#summary");
const applyButton = document.querySelector("#applyButton");

applyButton.addEventListener("click", function () {
  applications++;
  //countText.textContent = `Applications: ${applications}`;
  renderCompanies();
});

const companyInput = document.querySelector("#companyInput");
const addCompanyButton = document.querySelector("#addCompanyButton");
const companyList = document.querySelector("#companyList");

let companies = [];

const savedCompanies = localStorage.getItem("companies");

if (savedCompanies !== null) {
  companies = JSON.parse(savedCompanies).map(function (item) {
    if (typeof item === "string") {
      return { name: item, status: "Applied" };
    }
    return item;
  });
}

function renderCompanies() {
  companyList.innerHTML = "";

  for (const [index, company] of companies.entries()) {
    const item = document.createElement("li");
    item.textContent = `${company.name}`;
    const statusSelect = document.createElement("select");

  for (const status of ["Applied", "Interview", "Offer", "Rejected"]) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    statusSelect.appendChild(option);
  }

  statusSelect.value = company.status;
  statusSelect.addEventListener("change", function () {
    company.status = statusSelect.value;
    localStorage.setItem("companies", JSON.stringify(companies));
    renderCompanies();
    message.textContent = `${company.name} is now ${company.status}.`;
  });

  item.appendChild(statusSelect);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", function () {
    companies.splice(index, 1);
    localStorage.setItem("companies", JSON.stringify(companies));
    renderCompanies();
    message.textContent = `Removed ${company.name}.`;
  });

  item.appendChild(deleteButton);

  companyList.appendChild(item);

  }

  countText.textContent = `Applications: ${applications + companies.length}`;
  summaryText.textContent = `Applied: ${countByStatus("Applied")} · Interview: ${countByStatus("Interview")} · Offer: ${countByStatus("Offer")} · Rejected: ${countByStatus("Rejected")}`;
}

addCompanyButton.addEventListener("click", function () {
  const company = companyInput.value.trim();

  if (company === "") {
    message.textContent = "Please type a company name first.";
    return;
  }

  companies.push({ name: company, status: "Applied" });// initial status is "Applied"
  localStorage.setItem("companies", JSON.stringify(companies));
  renderCompanies();
 
  message.textContent = `Application recorded for ${company}.`;
  companyInput.value = "";
});

function countByStatus(status) {
  return companies.filter(function (company) {
    return company.status === status;
  }).length;
}

renderCompanies();