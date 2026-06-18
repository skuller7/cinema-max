package rc.ac.singidunum.programski_jezici.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import rc.ac.singidunum.programski_jezici.entity.User;
import rc.ac.singidunum.programski_jezici.repo.UserRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping(path = "/api/user")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository repository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @GetMapping
    public List<User> getUsers() {
        return repository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> register(@RequestBody User model) {
        if (repository.existsByEmail(model.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email already in use"));
        }

        User user = new User();
        user.setFirstName(model.getFirstName());
        user.setLastName(model.getLastName());
        user.setEmail(model.getEmail());
        user.setPassword(passwordEncoder.encode(model.getPassword()));
        user.setPhone(model.getPhone());
        user.setAddress(model.getAddress());
        user.setGender(model.getGender());

        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(user));
    }
}
