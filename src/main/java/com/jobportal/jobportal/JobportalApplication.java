package com.jobportal.jobportal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.jdbc.core.JdbcTemplate;

@SpringBootApplication
@RestController
public class JobportalApplication {

	private final JdbcTemplate jdbcTemplate;

	public JobportalApplication(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	@RequestMapping("/")
	public String home() {
		return "Welcome to Online Job & Internship Portal!";
	}

	@RequestMapping("/db-test")
	public String databaseTest() {
		jdbcTemplate.execute("SELECT 1");
		return "MySQL Database Connected Successfully!";
	}

	public static void main(String[] args) {
		SpringApplication.run(JobportalApplication.class, args);
	}
}