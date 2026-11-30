package com.training.springtraining.dto;

import com.training.springtraining.enums.Edibility;
import com.training.springtraining.enums.Season;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class MushroomDTO {

    private Long id;
    private String name;
    private String scientificName;
    private String description;
    private Edibility edibility;
    private Season season;
}