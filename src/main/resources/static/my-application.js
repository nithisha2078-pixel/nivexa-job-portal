
const userId = sessionStorage.getItem("userId");
const applicationList = document.getElementById("applicationList");

async function loadApplications() {

    if (!userId) {
        applicationList.innerHTML = "<p>Please login first!</p>";
        return;
    }

    try {
        const response = await fetch(
            `/api/applications/user/${userId}`
        );

        if (!response.ok) {
            throw new Error("API Error: " + response.status);
        }

        const applications = await response.json();

        if (applications.length === 0) {
            applicationList.innerHTML =
                "<p>No applications submitted yet.</p>";
            return;
        }

        applicationList.innerHTML = applications.map(app => `
            <div class="application-card">
                <h2>Application #${app.id}</h2>
                <p><strong>Name:</strong> ${app.fullName || "Not available"}</p>
                <p><strong>Email:</strong> ${app.email || "Not available"}</p>
                <p><strong>Job ID:</strong> ${app.jobId}</p>
                <p><strong>Applied Date:</strong> ${app.appliedAt || "N/A"}</p>
                <span class="status">
                    Status: ${app.applicationStatus || "APPLIED"}
                </span>
            </div>
        `).join("");

    } catch (error) {
        console.error("Application loading error:", error);
        applicationList.innerHTML =
            "<p>Unable to load applications. Please try again.</p>";
    }
}

loadApplications();
