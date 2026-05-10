package com.komp.busticketbackend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.komp.busticketbackend.model.Bus;
import com.komp.busticketbackend.service.BusService;

@RestController
@RequestMapping("/api/buses")
@CrossOrigin
public class BusController {

    @Autowired
    private BusService service;

    @GetMapping
    public List<Bus> getAllBuses() {
        return service.getAllBuses();
    }

    @PostMapping
    public Bus addBus(@RequestBody Bus bus) {
        return service.saveBus(bus);
    }
}