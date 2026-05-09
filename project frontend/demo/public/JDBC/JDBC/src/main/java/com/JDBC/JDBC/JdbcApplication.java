package com.JDBC.JDBC;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.JDBC.JDBC.Dao.stud_dao;
import com.JDBC.JDBC.entity.stud_entity;

@SpringBootApplication
public class JdbcApplication implements CommandLineRunner {
	
	@Autowired
	private stud_dao dao;
	public static void main(String[] args) {
		SpringApplication.run(JdbcApplication.class, args);
	}
	@Override
	public void run(String...args) throws Exception{
		//Insertion
//		stud_entity user = new stud_entity("vaidyta", "vaidytajadhav@gmail.com", "female","pune");
//		
//		
//		user.setName("vaidyta");
//		user.setEmail("vaidytajadhav@gmail.com");
//		user.setGender("vfemale");
//		user.setCity("pune");
//		boolean status = dao.insertUser(user);
//		
//		if(status) {
//			System.out.println("user inserted successfully...");
//		}
//		else {
//			System.out.println("user not inserted");
//		}
//	}


	stud_entity user =	dao.getUserByEmail("vaidytajadhav@gmail.com");
	System.out.println("User Name is " +user.getName());
	System.out.println("User EMail is " +user.getEmail());
	System.out.println("User Gender is " +user.getGender());
	System.out.println("User City is " +user.getCity());
		
	}

	

}
