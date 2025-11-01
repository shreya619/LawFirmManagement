package com.lawfirm.controller;

import com.lawfirm.entity.Case;
import com.lawfirm.repository.CaseRepository;
import com.lawfirm.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/cases")
@CrossOrigin(origins = "http://localhost:4200")
public class CaseController {
    
    private final CaseRepository caseRepository;
    private final UserRepository userRepository;
    
    public CaseController(CaseRepository caseRepository, UserRepository userRepository) {
        this.caseRepository = caseRepository;
        this.userRepository = userRepository;
    }
    
    @GetMapping
    public List<Case> getAllCases() {
        return caseRepository.findAll();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Case> getCaseById(@PathVariable Long id) {
        return caseRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('STAFF')")
    public Case createCase(@RequestBody Case caseEntity) {
        return caseRepository.save(caseEntity);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('STAFF')")
    public ResponseEntity<Case> updateCase(@PathVariable Long id, @RequestBody Case caseDetails) {
        return caseRepository.findById(id)
                .map(caseEntity -> {
                    caseEntity.setTitle(caseDetails.getTitle());
                    caseEntity.setDescription(caseDetails.getDescription());
                    caseEntity.setStatus(caseDetails.getStatus());
                    caseEntity.setUpdatedAt(LocalDateTime.now());
                    return ResponseEntity.ok(caseRepository.save(caseEntity));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}/assign/{staffId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('STAFF')")
    public ResponseEntity<Case> assignCase(@PathVariable Long id, @PathVariable Long staffId) {
        return caseRepository.findById(id)
                .map(caseEntity -> {
                    return userRepository.findById(staffId)
                            .map(staff -> {
                                caseEntity.setAssignedStaff(staff);
                                caseEntity.setUpdatedAt(LocalDateTime.now());
                                return ResponseEntity.ok(caseRepository.save(caseEntity));
                            })
                            .orElse(ResponseEntity.notFound().build());
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteCase(@PathVariable Long id) {
        return caseRepository.findById(id)
                .map(caseEntity -> {
                    caseRepository.delete(caseEntity);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/client/{clientId}")
    public List<Case> getCasesByClient(@PathVariable Long clientId) {
        return caseRepository.findByClientId(clientId);
    }
    
    @GetMapping("/status/{status}")
    public List<Case> getCasesByStatus(@PathVariable Case.CaseStatus status) {
        return caseRepository.findByStatus(status);
    }
}