
const urlParams = new URLSearchParams(window.location.search);

const selectedJob = urlParams.get("job");
const selectedJobId = urlParams.get("jobId");

if (selectedJob) {
    document.getElementById("jobTitle").value = selectedJob;
}

const applicationForm = document.getElementById("applicationForm");

applicationForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const message = document.getElementById("applicationMessage");
    const submitButton = applicationForm.querySelector(".submit-button");

    const userId = sessionStorage.getItem("userId");
    const jobId = selectedJobId;

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const qualification = document.getElementById("qualification").value.trim();
    const experience = document.getElementById("experience").value;
    const jobTitle = document.getElementById("jobTitle").value.trim();
    const resume = document.getElementById("resume").files[0];
    const coverLetter = document.getElementById("coverLetter").value.trim();
    const declaration = document.getElementById("declaration").checked;

    message.textContent = "";

    // Check login
    if (!userId) {
        message.textContent = "Please login before applying!";
        message.style.color = "red";
        return;
    }

    // Check job ID
    if (!jobId || !Number.isInteger(Number(jobId))) {
        message.textContent = "Invalid job selection. Please select a job again.";
        message.style.color = "red";
        return;
    }

    // Required fields
    if (!fullName || !email || !phone || !qualification ||
        !jobTitle || !resume || !coverLetter) {

        message.textContent = "Please complete all required fields.";
        message.style.color = "red";
        return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent = "Enter a valid 10-digit phone number.";
        message.style.color = "red";
        return;
    }

    // Resume validation
    if (resume.type !== "application/pdf" ||
        !resume.name.toLowerCase().endsWith(".pdf")) {

        message.textContent = "Please upload a PDF resume.";
        message.style.color = "red";
        return;
    }

    if (resume.size > 5 * 1024 * 1024) {
        message.textContent = "Resume size must be below 5 MB.";
        message.style.color = "red";
        return;
    }

    // Declaration validation
    if (!declaration) {
        message.textContent = "Please accept the declaration.";
        message.style.color = "red";
        return;
    }

    // Prepare form data
    const formData = new FormData();

    formData.append("userId", userId);
    formData.append("jobId", jobId);
    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("qualification", qualification);
    formData.append("experience", experience);
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);

    try {

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        const response = await fetch(
            "http://localhost:8080/api/applications/submit",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.text();

        if (!response.ok ||
            !result.toLowerCase().includes("successfully")) {

            throw new Error(result || "Application submission failed!");
        }

        message.textContent = result;
        message.style.color = "green";

        applicationForm.reset();

    } catch (error) {

        message.textContent =
            error.message || "Unable to connect to server.";

        message.style.color = "red";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Submit Application";
    }
});
