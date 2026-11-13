package com.example.springapp.serviceimpl;

import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.Document;
import com.example.springapp.repository.DocumentRepository;
import com.example.springapp.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;

    @Override
    public Document save(Document document) {
        document.setUploadedAt(LocalDateTime.now());
        return documentRepository.save(document);
    }

    @Override
    public Document getById(Long id) {
        return documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
    }

    @Override
    public List<Document> getAll() {
        return documentRepository.findAll();
    }

    @Override
    public List<Document> getByOwner(Long ownerId) {
        return documentRepository.findByOwnerId(ownerId);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        documentRepository.deleteById(id);
    }
}
