let myDev = {
  devID: 4,
  yearsExperience: 0.5,
  isActive: true,
  pictureUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Eden",
  email: "lord@example.com",
  phone: "234-567-8901",
  skills: ["Java", "Spring", "AWS"],
  bio: "A seasoned architect with over 12 years of experience, logicLord specializes in large-scale enterprise solutions using Java, Spring, and AWS. Currently on a sabbatical.",
  name: "Script-Kid",
};
let root = document.getElementById("root");

let card = document.createElement("div");
card.classList.add("card");

let cardHeader = document.createElement("div");
cardHeader.classList.add("card-header");

let cardBody = document.createElement("div");
cardBody.classList.add("card-body");

let gradientDiv = document.createElement("div");
gradientDiv.classList.add("gradient");

// card info

let name = document.createElement("h4");
name.textContent = myDev.name;

let activeStatus = document.createElement("p");
activeStatus.classList.add("status-badge");
activeStatus.innerHTML = myDev.isActive
  ? `<span class='active-dot'></span> Active`
  : `<span class='not-active-dot'></span> Not Active`;

let devId = document.createElement("span");
devId.id = "dev-id";
devId.textContent = myDev.devID;

let email = document.createElement("p");
email.innerHTML = `<b>Email</b>: ${myDev.email}`;

let phone = document.createElement("p");
phone.innerHTML = `<b>Phone</b>: ${myDev.phone}`;

let yearsExperience = document.createElement("p");
yearsExperience.innerHTML = `<b>yearsExperience</b>: ${myDev.yearsExperience} Years`;

// skills
let skillsDiv = document.createElement("div");
skillsDiv.classList.add("skills-list");

let java = document.createElement("span");
java.classList.add("badge");
java.classList.add("secondary");

let aws = document.createElement("span");
aws.classList.add("badge");
aws.classList.add("secondary");

let spring = document.createElement("span");
spring.classList.add("badge");
spring.classList.add("secondary");

java.textContent = myDev.skills[0];
aws.textContent = myDev.skills[1];
spring.textContent = myDev.skills[2];

// bio
let bio = document.createElement("p");
bio.classList.add("bio");
bio.innerHTML = myDev.bio;
let bioIndex = 0;

// add elements
skillsDiv.append(java, aws, spring);
cardHeader.append(devId, gradientDiv);
cardBody.append(
  name,
  activeStatus,
  bio,
  email,
  phone,
  yearsExperience,
  skillsDiv
);
card.append(cardHeader, cardBody);
root.append(card);

let link = document.createElement("link");
link.rel = "stylesheet";
link.href = "style.css";
document.head.appendChild(link);
