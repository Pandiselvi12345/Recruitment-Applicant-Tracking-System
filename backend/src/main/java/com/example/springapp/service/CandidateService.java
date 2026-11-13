package com.example.springapp.service;

import com.example.springapp.model.Candidate;
import java.util.List;

public interface CandidateService {
    Candidate create(Candidate candidate);
    Candidate getById(Long id);
    List<Candidate> getAll();
    Candidate update(Long id, Candidate candidate);
    void delete(Long id);
}
