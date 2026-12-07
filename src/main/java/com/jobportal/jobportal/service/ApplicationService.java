
package com.jobportal.jobportal.service;

import com.jobportal.jobportal.entity.Application;
import com.jobportal.jobportal.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    // Basic application submission
    public String applyForJob(int userId, int jobId) {

        Application application = new Application();

        application.setUserId(userId);
        application.setJobId(jobId);
        application.setApplicationStatus("APPLIED");

        applicationRepository.save(application);

        return "Application submitted successfully!";
    }

    // Save complete application form
    public String submitApplication(Application application) {

        if (application.getFullName() == null ||
                application.getEmail() == null ||
                application.getPhone() == null ||
                application.getCoverLetter() == null) {

            return "Please fill all required fields!";
        }

        application.setApplicationStatus("APPLIED");

        applicationRepository.save(application);

        return "Application submitted successfully!";
    }

    // Get applications of a particular user
    public List<Application> getApplicationsByUser(int userId) {

        return applicationRepository.findByUserId(userId);
    }

    // Get all applications
    public List<Application> getAllApplications() {

        return applicationRepository.findAll();
    }

    // Update application status
    public String updateApplicationStatus(int applicationId, String status) {

        Application application = applicationRepository
                .findById(applicationId)
                .orElse(null);

        if (application == null) {
            return "Application not found!";
        }

        application.setApplicationStatus(status.toUpperCase());

        applicationRepository.save(application);

        return "Application status updated successfully!";
    }
}
