//package com.komp.busticketbackend.controller;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//import com.komp.busticketbackend.model.User;
//import com.komp.busticketbackend.service.UserService;
//
//@RestController
//@RequestMapping("/api/users")
//@CrossOrigin
//public class UserController {
//
//    @Autowired
//    private UserService service;
//
//    @PostMapping
//    public User createUser(@RequestBody User user) {
//        return service.saveUser(user);
//    }
//}



package com.komp.busticketbackend.controller;

import com.komp.busticketbackend.model.User;
import com.komp.busticketbackend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")  // ✅ FIX HERE
public class UserController {

    @Autowired
    private UserRepository repository;

    @PostMapping
    public User create(@RequestBody User user) {
        return repository.save(user);
    }

    @GetMapping
    public List<User> getAll() {
        return repository.findAll();
    }

    // ✅ DELETE USER
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        repository.deleteById(id);
        return "User deleted";
    }
}