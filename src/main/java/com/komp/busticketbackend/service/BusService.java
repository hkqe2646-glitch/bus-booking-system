package com.komp.busticketbackend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import com.komp.busticketbackend.model.Bus;
import com.komp.busticketbackend.repository.BusRepository;

@Service
public class BusService {

    @Autowired
    private BusRepository repo;

    public List<Bus> getAllBuses() {
        return repo.findAll();
    }

    public Bus saveBus(Bus bus) {
        return repo.save(bus);
    }
}