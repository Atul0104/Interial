package com.JDBC.JDBC.Dao;

import org.springframework.boot.autoconfigure.security.SecurityProperties.User;
import org.springframework.jdbc.core.JdbcTemplate;

import org.springframework.stereotype.Repository;

import com.JDBC.JDBC.entity.stud_entity;
import com.example.demo.Dao.RowMapper;
import com.example.demo.Dao.UserDao.UserRowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.beans.factory.annotation.Autowired;
@Repository
public class stud_dao {
	@Autowired
	private JdbcTemplate template;
	//insert
	public boolean insertUser(stud_entity user) {
		boolean status = false;
		try {
			String insert = "insert into users(name,email,gender,city)values(?,?,?,?)";
			int count = template.update(insert, user.getName(),user.getEmail(),user.getGender(),user.getCity());
			if(count > 0) {
				status = true;
			}
			else {
				status = false;
			}
		}
		catch(Exception e) {
			status=false;
			e.printStackTrace();
		}
		return status;
	}
	public User getUserByEmail(String email) {
		
		   String get = "select * from users where email=?";
		  return template.queryForObject(get, new UserRowMapper(),email);
				
			}
			public static final class UserRowMapper implements RowMapper<stud_entity> {

				@Override
				public  stud_entity mapRow(ResultSet rs, int rowNum) throws SQLException {
					// TODO Auto-generated method stub
					stud_entity user = new stud_entity();   // create default contructor in entity
					user.setName(rs.getString("name"));
					user.setEmail(rs.getString("email"));
					user.setGender(rs.getString("gender"));
					user.setCity(rs.getString("city"));
					
					
					return user;
				}
				
			}
		
		
	}
	


