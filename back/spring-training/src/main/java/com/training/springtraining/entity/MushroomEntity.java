package com.training.springtraining.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.training.springtraining.enums.Edibility;
import com.training.springtraining.enums.Season;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@AllArgsConstructor 
@NoArgsConstructor 
@Builder 
@Getter 
@Table (name = "mushroom")
@Entity 
public class MushroomEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String scientificName;

    private String description;

    @Enumerated(EnumType.STRING)
    private Edibility edibility;

    @Enumerated(EnumType.STRING)
    private Season season; 

    @JsonIgnore
    @OneToMany(mappedBy = "mushroom")
    private List<ObservationEntity> observations;
}
