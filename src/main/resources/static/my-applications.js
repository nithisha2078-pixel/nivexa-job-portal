
const userId = sessionStorage.getItem("userId");
const applicationList = document.getElementById("applicationList");

async function loadApplications() {
    if (!userId) {
        applicationList.innerHTML = "Please login first!";
        return;
    }

    try {
        const response = await fetch(`/api/applications/user/${userId}`);

        if (!response.ok) {
            throw new Error("API Error: " + response.status);
        }

        const applications = await response.json();

        if (applications.length === 0) {
            applicationList.innerHTML = "No applications found.";
            return;
        }

        applicationList.innerHTML = applications.map(app => `
            <div class="application-card">
                <h2>Application #${app.id}</h2>
                <p>Name: ${app.fullName || "Not available"}</p>
                <p>Email: ${app.email}</p>
                <p>Job ID: ${app.jobId}</p>
                <p>Applied Date: ${app.appliedAt}</p>
                <span class="status">
                    Status: ${app.applicationStatus}
                </span>
            </div>
        `).join("");

    } catch (error) {
        console.error(error);
        applicationList.innerHTML = "Unable to load applications.";
    }
}

loadApplications();
