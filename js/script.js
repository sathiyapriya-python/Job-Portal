document.getElementById("categoryFilter").addEventListener("change", filterJobs);
document.getElementById("locationFilter").addEventListener("change", filterJobs);

function filterJobs() {
    let category = document.getElementById("categoryFilter").value;
    let location = document.getElementById("locationFilter").value;
    let jobs = document.querySelectorAll(".job-card");

    jobs.forEach(job => {
        let jobCategory = job.getAttribute("data-category");
        let jobLocation = job.getAttribute("data-location");

        if ((category === "All" || jobCategory === category) &&
            (location === "All" || jobLocation === location)) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }
    });
}


document.addEventListener("click", function(e) {
    if (e.target.classList.contains("save-btn")) {
        let jobTitle = e.target.parentElement.querySelector("h3").textContent;
        let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
        
        if (!savedJobs.includes(jobTitle)) {
            savedJobs.push(jobTitle);
            localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
            alert("Job saved!");
        } else {
            alert("Job already saved!");
        }
    }
});

