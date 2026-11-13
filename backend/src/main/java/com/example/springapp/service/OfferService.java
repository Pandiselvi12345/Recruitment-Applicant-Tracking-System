package com.example.springapp.service;

import com.example.springapp.dto.OfferRequest;
import com.example.springapp.model.Offer;

public interface OfferService {
    Offer create(OfferRequest request);
    java.util.List<Offer> getAll();
    Offer getById(Long id);
    Offer approve(Long id);
    Offer send(Long id);
    Offer respond(Long id, String response);
    void delete(Long id);
}
