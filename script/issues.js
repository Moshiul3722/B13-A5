const loadIssues = () => {
  url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayIssues(data));
};

const displayIssues = (issues) => {
  const issuesContainter = document.getElementById("issues-container");
  //   console.log(issues.data);

  for (let issue of issues.data) {
    // console.log(issue);
    const btnDiv = document.createElement("div");
    const labels = issue.labels
      .map(
        (label) =>
          `<span class="label border-1 px-3 py-1 rounded-full">${label}</span>`,
      )
      .join(" ");

    let borderColor;
    if (issue.status == "open") {
      borderColor = "#00b894";
    } else {
      borderColor = "#1e90ff";
    }

    let priorityColor;
    if (issue.priority == "high") {
      priorityColor = `<span class="text-[#EF4444] bg-[#EF4444]/20 px-4 py-1 rounded-full text-[12px]">HIGH</span>`;
    } else if (issue.priority == "medium") {
      priorityColor = `<span class="text-[#F59E0B] bg-[#F59E0B]/20 px-4 py-1 rounded-full text-[12px]">MEDIUM</span>`;
    } else {
      priorityColor = `<span class="text-[#9CA3AF] bg-[#9CA3AF]/20 px-4 py-1 rounded-full text-[12px]">LOW</span>`;
    }

    btnDiv.innerHTML = `
      <div class="border-0 border-t-4 border-t-[${borderColor}] h-full p-4 rounded-[8px] shadow-lg space-y-4">
      <div class="flex justify-between">
      <span ><i class="fa-brands fa-react"></i><i class="fa-regular fa-circle-check"></i></span>
      ${priorityColor}
      </div>
      <h2>${issue.title}</h2>
      <p>${issue.description}</p>
      
     <div>${labels}</div>
      

   
      </div>
      `;
    issuesContainter.append(btnDiv);
  }
};

loadIssues();
