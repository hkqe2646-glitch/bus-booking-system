//package com.komp.busticketbackend.service;
//
//import com.komp.busticketbackend.model.Seat;
//import com.komp.busticketbackend.repository.SeatRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//
//@Service
//public class SeatService {
//
//    @Autowired
//    private SeatRepository repository;
//
//    public Seat save(Seat seat) {
//        return repository.save(seat);
//    }
//
//    public List<Seat> getAll() {
//        return repository.findAll();
//    }
//
//    public void delete(Long id) {
//        repository.deleteById(id);
//    }
//
//    // ✅ DELETE ONLY USER DATA
//    public void deleteByUserId(Long userId) {
//        List<Seat> seats = repository.findByUserId(userId);
//        repository.deleteAll(seats);
//    }
//}



package com.komp.busticketbackend.service;

import com.komp.busticketbackend.model.Seat;
import com.komp.busticketbackend.repository.SeatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SeatService {

    @Autowired
    private SeatRepository repository;

    public Seat save(Seat seat) {
        return repository.save(seat);
    }

    public List<Seat> getAll() {
        return repository.findAll();
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public void deleteByUserId(Long userId) {
        List<Seat> seats = repository.findByUserId(userId);
        repository.deleteAll(seats);
    }
}