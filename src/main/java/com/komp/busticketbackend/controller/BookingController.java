//package com.komp.busticketbackend.controller;
//
//import com.komp.busticketbackend.model.Booking;
//import com.komp.busticketbackend.service.BookingService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/bookings")
//@CrossOrigin(origins = "http://localhost:5173")
//public class BookingController {
//
//    @Autowired
//    private BookingService service;
//
//    @PostMapping
//    public Booking create(@RequestBody Booking booking) {
//        return service.save(booking);
//    }
//
//    @GetMapping
//    public List<Booking> getAll() {
//        return service.getAll();
//    }
//
//    @DeleteMapping("/{id}")
//    public String delete(@PathVariable Long id) {
//        service.delete(id);
//        return "Booking deleted";
//    }
//
//    // ✅ DELETE USER BOOKINGS
//    @DeleteMapping("/user/{userId}")
//    public String deleteUserBookings(@PathVariable Long userId) {
//        service.deleteByUserId(userId);
//        return "User bookings deleted";
//    }
//}

package com.komp.busticketbackend.controller;

import com.komp.busticketbackend.model.Booking;
import com.komp.busticketbackend.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private BookingService service;

    @PostMapping
    public Booking create(@RequestBody Booking booking) {
        return service.save(booking);
    }

    @GetMapping
    public List<Booking> getAll() {
        return service.getAll();
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Booking deleted";
    }

    // ✅ DELETE USER BOOKINGS
    @DeleteMapping("/user/{userId}")
    public String deleteUserBookings(@PathVariable Long userId) {
        service.deleteByUserId(userId);
        return "User bookings deleted";
    }
}