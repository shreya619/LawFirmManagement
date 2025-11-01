package com.lawfirm.repository;

import com.lawfirm.entity.Case;
import com.lawfirm.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CaseRepository extends JpaRepository<Case, Long> {
    List<Case> findByClientId(Long clientId);
    List<Case> findByAssignedStaff(User staff);
    List<Case> findByStatus(Case.CaseStatus status);
    List<Case> findByCaseNumberContaining(String caseNumber);
    List<Case> findByTitleContaining(String title);
}