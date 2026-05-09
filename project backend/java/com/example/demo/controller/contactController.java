package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.contact;
import com.example.demo.repo.contactRepo;

@CrossOrigin(origins="*")
@RestController

public class contactController {
@Autowired
private contactRepo repo;

@PostMapping("api/contact")
public ResponseEntity<contact> submitContact (@RequestBody contact con) {
	System.out.println("details added");
	contact savecontact = repo.save(con);
	return new ResponseEntity<>(savecontact, HttpStatus.CREATED);
}
}
