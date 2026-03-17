package rc.ac.singidunum.programski_jezici.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import rc.ac.singidunum.programski_jezici.entity.Ticket;
import rc.ac.singidunum.programski_jezici.repo.TicketRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping(path = "/api/ticket")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class TicketController {

    private final TicketRepository repository;

    @GetMapping
    public List<Ticket> getTickets() {
        return repository.findAll();
    }

    @GetMapping(path = "/{id}")
    public ResponseEntity<Ticket> getTicket(@PathVariable Integer id) {
        return ResponseEntity.of(repository.findById(id));
    }

    @PostMapping
    public Ticket createTicket(@RequestBody Ticket model) {
        Ticket ticket = new Ticket();
        ticket.setUuid(model.getUuid());
        ticket.setCustomer(model.getCustomer());
        ticket.setProjection(model.getProjection());
        ticket.setSeat(model.getSeat());
        ticket.setPaid(model.getPaid());
        ticket.setPaidAt(model.getPaidAt());
        ticket.setUsedAt(model.getUsedAt());
        ticket.setCreatedAt(LocalDateTime.now());
        return repository.save(ticket);
    }

    @PutMapping(path = "/{id}")
    public Ticket updateTicket(@PathVariable Integer id, @RequestBody Ticket model) {
        Ticket ticket = repository.findById(id).orElseThrow();
        ticket.setUuid(model.getUuid());
        ticket.setCustomer(model.getCustomer());
        ticket.setProjection(model.getProjection());
        ticket.setSeat(model.getSeat());
        ticket.setPaid(model.getPaid());
        ticket.setPaidAt(model.getPaidAt());
        ticket.setUsedAt(model.getUsedAt());
        ticket.setUpdatedAt(LocalDateTime.now());
        return repository.save(ticket);
    }

    @DeleteMapping(path = "/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTicket(@PathVariable Integer id) {
        Ticket ticket = repository.findById(id).orElseThrow();
        ticket.setDeletedAt(LocalDateTime.now());
        repository.save(ticket);
    }

}
