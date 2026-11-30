package com.training.springtraining.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.training.springtraining.entity.MushroomEntity;

public interface MushroomRepository extends JpaRepository<MushroomEntity, Long> {
    
}
