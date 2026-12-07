
// JOB DETAILS FROM DATABASE
let jobs = [];

// HTML ELEMENTS
const jobList = document.getElementById("jobList");
const searchInput = document.getElementById("searchInput");
const locationInput = document.getElementById("locationInput");
const typeFilter = document.getElementById("typeFilter");
const searchButton = document.getElementById("searchButton");
const jobCount = document.getElementById("jobCount");
const emptyMessage = document.getElementById("emptyMessage");

// DISPLAY JOBS
function displayJobs(jobArray) {
    jobList.innerHTML = "";

    jobCount.textContent = `${jobArray.length} jobs found`;
    emptyMessage.hidden = jobArray.length !== 0;

    jobArray.forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title;

        const company = document.createElement("p");
        company.className = "company";
        company.textContent = job.companyName;

        const details = document.createElement("div");
        details.className = "job-details";

        [job.location, job.jobType, job.salary].forEach(value => {
            const tag = document.createElement("span");
            tag.textContent = value || "Not specified";
            details.appendChild(tag);
        });

        const description = document.createElement("p");
        description.className = "description";
        description.textContent = job.description;

        const applyButton = document.createElement("button");
        applyButton.className = "apply-button";
        applyButton.textContent = "Apply Now";

        applyButton.addEventListener("click", () => {
            const userId = sessionStorage.getItem("userId");

            if (!userId) {
                alert("Please login before applying for a job.");
                window.location.href = "login.html";
                return;
            }

            const params = new URLSearchParams({
                jobId: job.id,
                job: job.title
            });

            window.location.href = "application.html?" + params.toString();
        });

        card.append(
            title,
            company,
            details,
            description,
            applyButton
        );

        jobList.appendChild(card);
    });
}

// SEARCH AND FILTER JOBS
function searchJobs() {
    const keyword = searchInput.value.toLowerCase().trim();
    const location = locationInput.value.toLowerCase().trim();
    const type = typeFilter.value;

    const filteredJobs = jobs.filter(job => {
        const matchesKeyword =
            (job.title || "").toLowerCase().includes(keyword) ||
            (job.companyName || "").toLowerCase().includes(keyword);

        const matchesLocation =
            (job.location || "").toLowerCase().includes(location);

        const matchesType =
            type === "" || job.jobType === type;

        return matchesKeyword && matchesLocation && matchesType;
    });

    displayJobs(filteredJobs);
}

// FETCH JOBS FROM MYSQL THROUGH SPRING BOOT
async function loadJobs() {
    jobList.innerHTML = "Loading jobs...";

    try {
        const response = await fetch("/api/jobs/all");

        if (!response.ok) {
            throw new Error("Unable to fetch jobs. Status: " + response.status);
        }

        jobs = await response.json();

        displayJobs(jobs);

    } catch (error) {
        console.error("Job loading error:", error);
        jobList.innerHTML = "Unable to load jobs. Please try again.";
        jobCount.textContent = "0 jobs found";
    }
}

// EVENT LISTENERS
searchButton.addEventListener("click", searchJobs);
searchInput.addEventListener("input", searchJobs);
locationInput.addEventListener("input", searchJobs);
typeFilter.addEventListener("change", searchJobs);

// INITIAL LOAD
loadJobs();
