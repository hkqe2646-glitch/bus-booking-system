//package com.komp.busticketbackend.model;
//
//import jakarta.persistence.*;
//import java.time.LocalDateTime;
//
//@Entity
//public class Seat {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private Long userId;
//    private Long busId;
//
//    private String seatNumber;
//
//    private LocalDateTime bookingTime = LocalDateTime.now();
//
//    public Long getId() { return id; }
//
//    public Long getUserId() { return userId; }
//    public void setUserId(Long userId) { this.userId = userId; }
//
//    public Long getBusId() { return busId; }
//    public void setBusId(Long busId) { this.busId = busId; }
//
//    public String getSeatNumber() { return seatNumber; }
//    public void setSeatNumber(String seatNumber) { this.seatNumber = seatNumber; }
//
//    public LocalDateTime getBookingTime() { return bookingTime; }
//}
// 
//
//package com.komp.busticketbackend.model;
//
//import jakarta.persistence.*;
//import java.time.LocalDateTime;
//
//@Entity
//public class Seat {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private Long userId;
//    private Long busId;
//
//    // ✅ IMPORTANT NAME (match frontend)
//    private String seatNumber;
//
//    private LocalDateTime bookingTime = LocalDateTime.now();
//
//    public Long getId() { return id; }
//
//    public Long getUserId() { return userId; }
//    public void setUserId(Long userId) { this.userId = userId; }
//
//    public Long getBusId() { return busId; }
//    public void setBusId(Long busId) { this.busId = busId; }
//
//    public String getSeatNumber() { return seatNumber; }
//    public void setSeatNumber(String seatNumber) { this.seatNumber = seatNumber; }
//
//    public LocalDateTime getBookingTime() { return bookingTime; }
//}




package com.komp.busticketbackend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "seat")
public class Seat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ✅ Link to user
    private Long userId;

    // ✅ Link to bus
    private Long busId;

    // ✅ Seat number (String like A1, B2)
    private String seatNumber;

    // ✅ Auto booking time
    private LocalDateTime bookingTime = LocalDateTime.now();

    // 🔹 Default constructor
    public Seat() {}

    // 🔹 Getters & Setters

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getBusId() {
        return busId;
    }

    public void setBusId(Long busId) {
        this.busId = busId;
    }

    public String getSeatNumber() {
        return seatNumber;
    }

    public void setSeatNumber(String seatNumber) {
        this.seatNumber = seatNumber;
    }

    public LocalDateTime getBookingTime() {
        return bookingTime;
    }

    public void setBookingTime(LocalDateTime bookingTime) {
        this.bookingTime = bookingTime;
    }
}