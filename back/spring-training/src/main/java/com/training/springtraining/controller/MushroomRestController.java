package com.training.springtraining.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.training.springtraining.dto.MushroomDTO;
import com.training.springtraining.service.MushroomService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@CrossOrigin(origins = "http://localhost:4200")
@RestController 
public class MushroomRestController {

    private final MushroomService mushroomService;


    public MushroomRestController(MushroomService mushroomService) {
        this.mushroomService = mushroomService;
    }
    

    @GetMapping ("/mushrooms")
    public List<MushroomDTO> get() {
        return mushroomService.getAllMushrooms();
    }

    @GetMapping("/{id}")
    public ResponseEntity<MushroomDTO> getById(@PathVariable Long id) {
        return mushroomService.getMushroomById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/mushrooms")
    public MushroomDTO save(@RequestBody MushroomDTO mushroom) { 
        MushroomDTO res = this.mushroomService.createMushroom(mushroom);
        return res;
    }
        
}
