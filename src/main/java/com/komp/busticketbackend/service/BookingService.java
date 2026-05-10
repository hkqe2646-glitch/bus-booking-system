//package com.komp.busticketbackend.service;
//
//import com.komp.busticketbackend.model.Booking;
//import com.komp.busticketbackend.repository.BookingRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//
//@Service
//public class BookingService {
//
//    @Autowired
//    private BookingRepository repository;
//
//    public Booking save(Booking booking) {
//        return repository.save(booking);
//    }
//
//    public List<Booking> getAll() {
//        return repository.findAll();
//    }
//
//    public void delete(Long id) {
//        repository.deleteById(id);
//    }
//
//    // ✅ DELETE ONLY USER BOOKINGS
//    public void deleteByUserId(Long userId) {
//        List<Booking> list = repository.findByUserId(userId);
//        repository.deleteAll(list);
//    }
//}

package com.komp.busticketbackend.service;

import com.komp.busticketbackend.model.Booking;
import com.komp.busticketbackend.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository repository;

    public Booking save(Booking booking) {
        return repository.save(booking);
    }

    public List<Booking> getAll() {
        return repository.findAll();
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    // ✅ IMPORTANT
    public void deleteByUserId(Long userId) {
        List<Booking> list = repository.findByUserId(userId);
        repository.deleteAll(list);
    }
}