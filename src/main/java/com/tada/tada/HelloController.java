package com.tada.tada;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class HelloController {

    @Autowired
    private UserRepository userRepository;

    // Ana sayfa / sağlık kontrolü
    @GetMapping("/")
    public String hello() {
        return "Hello, Spring Boot!";
    }

    // Eski çakışan /users yerine farklı bir endpoint
    @GetMapping("/hello-users")
    public List<User> getUsers() {
        return userRepository.findAll();
    }

    // Tekil kullanıcı ekleme
    @PostMapping("/user")
    public User addUser(@RequestBody User user) {
        return userRepository.save(user);
    }
}