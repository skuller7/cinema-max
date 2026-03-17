package rc.ac.singidunum.programski_jezici.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import rc.ac.singidunum.programski_jezici.entity.Projection;
import rc.ac.singidunum.programski_jezici.repo.ProjectionRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping(path = "/api/projection")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class ProjectionController {

    private final ProjectionRepository repository;

    @GetMapping
    public List<Projection> getProjections() {
        return repository.findAll();
    }

    @GetMapping(path = "/{id}")
    public ResponseEntity<Projection> getProjection(@PathVariable Integer id) {
        return ResponseEntity.of(repository.findById(id));
    }

    @PostMapping
    public Projection createProjection(@RequestBody Projection model) {
        Projection projection = new Projection();
        projection.setMovieId(model.getMovieId());
        projection.setTime(model.getTime());
        projection.setHall(model.getHall());
        projection.setCreatedAt(LocalDateTime.now());
        return repository.save(projection);
    }

    @PutMapping(path = "/{id}")
    public Projection updateProjection(@PathVariable Integer id, @RequestBody Projection model) {
        Projection projection = repository.findById(id).orElseThrow();
        projection.setMovieId(model.getMovieId());
        projection.setTime(model.getTime());
        projection.setHall(model.getHall());
        projection.setUpdatedAt(LocalDateTime.now());
        return repository.save(projection);
    }

    @DeleteMapping(path = "/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProjection(@PathVariable Integer id) {
        Projection projection = repository.findById(id).orElseThrow();
        projection.setDeletedAt(LocalDateTime.now());
        repository.save(projection);
    }

}
