package com.lawfirm.controller;

import com.lawfirm.entity.Case;
import com.lawfirm.repository.CaseRepository;
import com.lawfirm.repository.ClientRepository;
import com.lawfirm.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {
    
    private final CaseRepository caseRepository;
    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    
    public DashboardController(CaseRepository caseRepository, 
                              ClientRepository clientRepository,
                              UserRepository userRepository) {
        this.caseRepository = caseRepository;
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
    }
    
    @GetMapping("/metrics")
    public Map<String, Object> getDashboardMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        metrics.put("totalClients", clientRepository.count());
        metrics.put("totalCases", caseRepository.count());
        metrics.put("totalStaff", userRepository.count());
        metrics.put("openCases", caseRepository.findByStatus(Case.CaseStatus.OPEN).size());
        metrics.put("inProgressCases", caseRepository.findByStatus(Case.CaseStatus.IN_PROGRESS).size());
        metrics.put("closedCases", caseRepository.findByStatus(Case.CaseStatus.CLOSED).size());
        
        return metrics;
    }
    
    @GetMapping("/recent-cases")
    public List<Case> getRecentCases() {
        return caseRepository.findAll().stream()
                .sorted((c1, c2) -> c2.getCreatedAt().compareTo(c1.getCreatedAt()))
                .limit(5)
                .toList();
    }
}