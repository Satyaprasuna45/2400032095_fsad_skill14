package com.klu.service;

import com.klu.model.User;
import com.klu.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepo userRepo;

    // Register
    public User registerUser(User user) {
        return userRepo.save(user);
    }

    // Authenticate
    public Optional<User> authenticate(String username, String password) {
        Optional<User> user = userRepo.findByUsername(username);
        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user;
        }
        return Optional.empty();
    }

    // Fetch by username
    public Optional<User> getUserByUsername(String username) {
        return userRepo.findByUsername(username);
    }
}