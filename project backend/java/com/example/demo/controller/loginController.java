package com.example.demo.controller;

import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.loginEntity;
import com.example.demo.repo.loginRepo;

@RestController
@CrossOrigin("*")
@RequestMapping("/api")
public class loginController {

    @Autowired
    private loginRepo repo;

   
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody loginEntity entity) {
        if (repo.findByEmail(entity.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message","User already exists"));
        }
        repo.save(entity);
        return ResponseEntity.ok(Map.of("message","Signup successful"));
    }

    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody loginEntity user) {
        Optional<loginEntity> found = repo.findByEmail(user.getEmail());
        if (found.isPresent() && found.get().getPassword().equals(user.getPassword())) {
            return ResponseEntity.ok(Map.of("message","Login successful"));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message","Invalid credentials"));
    }
}
