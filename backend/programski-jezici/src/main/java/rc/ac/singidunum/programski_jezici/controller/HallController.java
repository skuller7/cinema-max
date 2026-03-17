package rc.ac.singidunum.programski_jezici.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import rc.ac.singidunum.programski_jezici.entity.Hall;
import rc.ac.singidunum.programski_jezici.repo.HallRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping(path = "/api/hall")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class HallController {

    private final HallRepository repository;

    @GetMapping
    public List<Hall> getHalls() {
        return repository.findAll();
    }

    @GetMapping(path = "/{id}")
    public ResponseEntity<Hall> getHall(@PathVariable Integer id) {
        return ResponseEntity.of(repository.findById(id));
    }

    @PostMapping
    public Hall createHall(@RequestBody Hall model) {
        Hall hall = new Hall();
        hall.setName(model.getName());
        hall.setCapacity(model.getCapacity());
        hall.setCreatedAt(LocalDateTime.now());
        return repository.save(hall);
    }

    @PutMapping(path = "/{id}")
    public Hall updateHall(@PathVariable Integer id, @RequestBody Hall model) {
        Hall hall = repository.findById(id).orElseThrow();
        hall.setName(model.getName());
        hall.setCapacity(model.getCapacity());
        return repository.save(hall);
    }

    @DeleteMapping(path = "/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteHall(@PathVariable Integer id) {
        repository.findById(id).orElseThrow();
        repository.deleteById(id);
    }

}
