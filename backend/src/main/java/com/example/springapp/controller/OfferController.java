package com.example.springapp.controller;

import com.example.springapp.dto.OfferRequest;
import com.example.springapp.model.Offer;
import com.example.springapp.service.OfferService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/offers")
@RequiredArgsConstructor
public class OfferController {

    private final OfferService offerService;

    @GetMapping
    public ResponseEntity<java.util.List<Offer>> getAll() {
        return ResponseEntity.ok(offerService.getAll());
    }

    @PostMapping
    public ResponseEntity<Offer> create(@RequestBody OfferRequest request) {
        return ResponseEntity.ok(offerService.create(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Offer> getById(@PathVariable Long id) {
        return ResponseEntity.ok(offerService.getById(id));
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<Offer> approve(@PathVariable Long id) {
        return ResponseEntity.ok(offerService.approve(id));
    }

    @PutMapping("/{id}/send")
    public ResponseEntity<Offer> send(@PathVariable Long id) {
        return ResponseEntity.ok(offerService.send(id));
    }

    @PutMapping("/{id}/respond")
    public ResponseEntity<Offer> respond(@PathVariable Long id, @RequestParam String response) {
        return ResponseEntity.ok(offerService.respond(id, response));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        offerService.delete(id);
        return ResponseEntity.ok("Offer deleted");
    }
}
