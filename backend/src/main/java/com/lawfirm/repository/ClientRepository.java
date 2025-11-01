package com.lawfirm.repository;

import com.lawfirm.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
    @Query("SELECT c FROM Client c WHERE c.firstName LIKE %:name% OR c.lastName LIKE %:name%")
    List<Client> findByName(@Param("name") String name);
    
    List<Client> findByEmailContaining(String email);
}