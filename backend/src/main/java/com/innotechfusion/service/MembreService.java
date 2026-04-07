package com.innotechfusion.service;

import com.innotechfusion.entity.Membre;
import com.innotechfusion.repository.MembreRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MembreService {

    private final MembreRepository membreRepository;

    public MembreService(MembreRepository membreRepository) {
        this.membreRepository = membreRepository;
    }

    @Transactional(readOnly = true)
    public List<Membre> getAllMembres() {
        return membreRepository.findAll(Sort.by("nom").ascending().and(Sort.by("prenom").ascending()));
    }

    @Transactional
    public Membre voterPour(Long id) {
        Membre membre = membreRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Membre non trouvé"));

        if (!membre.isAVote()) {
            membre.setAVote(true);
            return membreRepository.save(membre);
        }

        return membre;
    }
}
