package com.jobportal.jobportal.repository;

import com.jobportal.jobportal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {

    boolean existsByEmail(String email);
    java.util.Optional<User> findByEmail(String email);

}