package com.innotechfusion.controller;

import com.innotechfusion.entity.Membre;
import com.innotechfusion.service.MembreService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/membres")
@CrossOrigin(origins = "*") // Pour le POC uniquement.
public class MembreController {

    private final MembreService membreService;

    public MembreController(MembreService membreService) {
        this.membreService = membreService;
    }

    @GetMapping
    public ResponseEntity<List<Membre>> getAllMembres() {
        return ResponseEntity.ok(membreService.getAllMembres());
    }

    @PatchMapping("/{id}/voter")
    public ResponseEntity<Membre> voter(@PathVariable Long id) {
        return ResponseEntity.ok(membreService.voterPour(id));
    }
}
