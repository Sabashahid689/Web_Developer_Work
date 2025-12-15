function generateCV() {
  const name = document.getElementById("name").value || "Your Name";
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const skills = document.getElementById("skills").value;
  const experience = document.getElementById("experience").value;
  const education = document.getElementById("education").value;
  const portfolio = document.getElementById("portfolio").value.split(',').map(p => p.trim());

  document.getElementById("cvName").innerText = name;
  document.getElementById("cvContact").innerText = `${email} | ${phone}`;
  document.getElementById("cvSummary").innerText = summary;
  document.getElementById("cvSkills").innerText = skills;
  document.getElementById("cvExperience").innerText = experience;
  document.getElementById("cvEducation").innerText = education;

  const portfolioList = document.getElementById("cvPortfolio");
  portfolioList.innerHTML = "";
  portfolio.forEach(proj => {
    if(proj) {
      const li = document.createElement("li");
      li.innerText = proj;
      portfolioList.appendChild(li);
    }
  });
}
