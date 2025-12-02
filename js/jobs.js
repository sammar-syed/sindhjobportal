async function loadJobs() {
  try {
    const res = await fetch("http://localhost:5000/api/jobs");
    const jobs = await res.json();
    const jobContainer = document.getElementById("jobContainer");
    jobContainer.innerHTML = "";

    jobs.forEach((job) => {
      const jobCard = document.createElement("div");
      jobCard.className =
        "rounded-xl border bg-white shadow-sm p-6 flex flex-col justify-between hover:shadow-lg transition-shadow";

      jobCard.innerHTML = `
        <div class="mb-4">
          <h3 class="text-lg font-bold text-green-700">${job.JobTitle}</h3>
          <p class="text-sm text-gray-600 mb-2">${job.Department}</p>
          <div class="flex items-center text-sm text-gray-500">
            <span class="material-symbols-outlined text-base mr-1">location_on</span>
            ${job.City}
          </div>
        </div>
        <div class="flex justify-between items-center border-t pt-4 mt-auto">
          <div class="text-sm">
            <p class="font-semibold">Last Date:</p>
            <p class="text-gray-600">${new Date(job.LastDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            })}</p>
          </div>
          <a class="inline-flex items-center justify-center text-sm font-medium text-green-600 hover:underline"
             href="${job.DetailUrl}">
            View Details
            <span class="material-symbols-outlined text-base ml-1">arrow_forward</span>
          </a>
        </div>
      `;
      jobContainer.appendChild(jobCard);
    });
  } catch (err) {
    console.error("Error loading jobs:", err);
  }
}

// Load jobs when page loads
document.addEventListener("DOMContentLoaded", loadJobs);
