
package com.jobportal.jobportal.controller;

import com.jobportal.jobportal.entity.Application;
import com.jobportal.jobportal.service.ApplicationService;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Submit application with resume
    @PostMapping(value = "/submit",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String submitApplication(

            @RequestParam int userId,
            @RequestParam int jobId,
            @RequestParam String fullName,
            @RequestParam String email,
            @RequestParam String phone,
            @RequestParam String qualification,
            @RequestParam String experience,
            @RequestParam String coverLetter,
            @RequestParam("resume") MultipartFile resume) {

        try {

            if (resume.isEmpty()) {
                return "Please upload your resume!";
            }

            if (!"application/pdf".equalsIgnoreCase(resume.getContentType())) {
                return "Only PDF resumes are allowed!";
            }

            if (resume.getSize() > 5 * 1024 * 1024) {
                return "Resume must be below 5 MB!";
            }

            String originalName = resume.getOriginalFilename();

            if (originalName == null ||
                    !originalName.toLowerCase().endsWith(".pdf")) {
                return "Please upload a valid PDF file!";
            }

            Path uploadPath = Paths.get("uploads");
            Files.createDirectories(uploadPath);

            String storedName = UUID.randomUUID() + ".pdf";

            Path filePath = uploadPath.resolve(storedName);

            resume.transferTo(filePath);

            Application application = new Application();

            application.setUserId(userId);
            application.setJobId(jobId);
            application.setFullName(fullName);
            application.setEmail(email);
            application.setPhone(phone);
            application.setQualification(qualification);
            application.setExperience(experience);
            application.setCoverLetter(coverLetter);
            application.setResumeFileName(storedName);

            return applicationService.submitApplication(application);

        } catch (IOException e) {

            return "Resume upload failed!";
        }
    }

    // Get applications by user
    @GetMapping("/user/{userId}")
    public List<Application> getUserApplications(
            @PathVariable int userId) {

        return applicationService.getApplicationsByUser(userId);
    }

    // Get all applications
    @GetMapping("/all")
    public List<Application> getAllApplications() {

        return applicationService.getAllApplications();
    }

    // Update application status
    @PutMapping("/update-status/{applicationId}")
    public String updateStatus(
            @PathVariable int applicationId,
            @RequestParam String status) {

        return applicationService.updateApplicationStatus(
                applicationId,
                status.toUpperCase()
        );
    }
}
