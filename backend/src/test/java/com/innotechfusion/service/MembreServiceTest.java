package com.innotechfusion.service;

import com.innotechfusion.entity.Membre;
import com.innotechfusion.repository.MembreRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Sort;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MembreServiceTest {

    @Mock
    private MembreRepository membreRepository;

    @InjectMocks
    private MembreService membreService;

    @Test
    void shouldReturnAllMembres() {
        Membre membre = new Membre();
        membre.setNom("Dupont");

        when(membreRepository.findAll(any(Sort.class))).thenReturn(List.of(membre));

        List<Membre> result = membreService.getAllMembres();

        assertEquals(1, result.size());
        assertEquals("Dupont", result.get(0).getNom());
        verify(membreRepository, times(1)).findAll(any(Sort.class));
    }

    @Test
    void shouldMarkMembreAsVoted() {
        Membre membre = new Membre();
        membre.setNom("Martin");
        membre.setAVote(false);

        when(membreRepository.findById(1L)).thenReturn(Optional.of(membre));
        when(membreRepository.save(membre)).thenReturn(membre);

        Membre result = membreService.voterPour(1L);

        assertTrue(result.isAVote());
        verify(membreRepository, times(1)).save(membre);
    }

    @Test
    void shouldNotChangeVoteIfAlreadyVoted() {
        Membre membre = new Membre();
        membre.setAVote(true);

        when(membreRepository.findById(1L)).thenReturn(Optional.of(membre));

        Membre result = membreService.voterPour(1L);

        assertTrue(result.isAVote());
        verify(membreRepository, never()).save(any());
    }

    @Test
    void shouldThrowExceptionWhenMembreNotFound() {
        when(membreRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> membreService.voterPour(99L));
    }
}
