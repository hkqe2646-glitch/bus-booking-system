

package com.komp.busticketbackend.controller;

import com.komp.busticketbackend.model.Seat;
import com.komp.busticketbackend.service.SeatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
@CrossOrigin(origins = "http://localhost:5173")
public class SeatController {

    @Autowired
    private SeatService service;

    // ✅ CREATE SEAT (BOOKING)
    @PostMapping
    public Seat create(@RequestBody Seat seat) {
        return service.save(seat);
    }

    // ✅ GET ALL BOOKINGS
    @GetMapping
    public List<Seat> getAll() {
        return service.getAll();
    }

    // ✅ DELETE ONE BOOKING
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Seat deleted";
    }

    // ✅ DELETE ALL BOOKINGS OF A USER
    @DeleteMapping("/user/{userId}")
    public String deleteUserSeats(@PathVariable Long userId) {
        service.deleteByUserId(userId);
        return "User seats deleted";
    }
}