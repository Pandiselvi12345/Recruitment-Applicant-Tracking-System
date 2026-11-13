package com.example.springapp.controller;

import com.example.springapp.model.Document;
import com.example.springapp.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @PostMapping
    public ResponseEntity<Document> upload(@RequestBody Document document) {
        return ResponseEntity.ok(documentService.save(document));
    }

    @GetMapping
    public ResponseEntity<List<Document>> getAll() {
        return ResponseEntity.ok(documentService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Document> getById(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.getById(id));
    }

    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<Document>> getByOwner(@PathVariable Long ownerId) {
        return ResponseEntity.ok(documentService.getByOwner(ownerId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        documentService.delete(id);
        return ResponseEntity.ok("Document deleted");
    }
}
