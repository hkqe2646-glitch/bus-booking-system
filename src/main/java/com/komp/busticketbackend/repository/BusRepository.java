package com.komp.busticketbackend.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.komp.busticketbackend.model.Bus;

public interface BusRepository extends JpaRepository<Bus, Long> {
}



