package com.innotechfusion.repository;

import com.innotechfusion.entity.Membre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MembreRepository extends JpaRepository<Membre, Long> {
    // Spring Data JPA génère automatiquement les opérations CRUD.
}
