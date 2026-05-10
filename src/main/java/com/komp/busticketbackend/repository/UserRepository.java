package com.komp.busticketbackend.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.komp.busticketbackend.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
}


