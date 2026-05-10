

package com.komp.busticketbackend.repository;

import com.komp.busticketbackend.model.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByUserId(Long userId);
}