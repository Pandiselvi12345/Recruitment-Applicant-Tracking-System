package com.example.springapp.service;

import com.example.springapp.model.Document;
import java.util.List;

public interface DocumentService {
    Document save(Document document);
    Document getById(Long id);
    List<Document> getAll();
    List<Document> getByOwner(Long ownerId);
    void delete(Long id);
}
