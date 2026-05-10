//package com.komp.busticketbackend.repository;
//
//import com.komp.busticketbackend.model.Booking;
//import org.springframework.data.jpa.repository.JpaRepository;
//import java.util.List;
//
//public interface BookingRepository extends JpaRepository<Booking, Long> {
//
//    List<Booking> findByUserId(Long userId);   // ✅ IMPORTANT
//}

package com.komp.busticketbackend.repository;

import com.komp.busticketbackend.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);
}