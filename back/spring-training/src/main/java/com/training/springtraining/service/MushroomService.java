package com.training.springtraining.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.training.springtraining.dto.MushroomDTO;
import com.training.springtraining.entity.MushroomEntity;
import com.training.springtraining.repository.MushroomRepository;

@Service 
public class MushroomService {
    
    private final MushroomRepository mushroomRepository;


    public MushroomService(MushroomRepository mushroomRepository) {
        this.mushroomRepository = mushroomRepository;
    }

    public List<MushroomDTO> getAllMushrooms() {
        return mushroomRepository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public Optional<MushroomDTO> getMushroomById(long id) {
        return mushroomRepository.findById(id)
                .map(this::toDTO);
    }

    private MushroomDTO toDTO(MushroomEntity mushroom) {
        return MushroomDTO.builder()
                .id(mushroom.getId())
                .name(mushroom.getName())
                .scientificName(mushroom.getScientificName())
                .description(mushroom.getDescription())
                .edibility(mushroom.getEdibility())
                .season(mushroom.getSeason())
                .build();
    }

    public MushroomDTO createMushroom(MushroomDTO mushroomDTO) {
        
        MushroomEntity mushroom = MushroomEntity.builder()
            .name(mushroomDTO.getName())
            .scientificName(mushroomDTO.getScientificName())
            .description(mushroomDTO.getDescription())
            .season(mushroomDTO.getSeason())
            .edibility(mushroomDTO.getEdibility())
            .build();

        MushroomEntity savedMushroom = mushroomRepository.save(mushroom);   
        
        MushroomDTO res = toDTO(savedMushroom);
        return res;
    }
}
