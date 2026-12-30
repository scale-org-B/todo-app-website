package com.tada.tada;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/users") // tüm endpoint'ler /users ile başlar
public class UserController {

    private final UserRepository repo;

    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    // Kullanıcı listeleme
    @GetMapping
    public List<User> list() {
        return repo.findAll();
    }

    // Yeni kullanıcı ekleme
    @PostMapping
    public User create(@RequestBody User u) {
        return repo.save(u);
    }
}