package com.croissant.ecommerce.repository;

import com.croissant.ecommerce.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    List<Product> findByNameContainingIgnoreCase(String name);
    
    @Query("SELECT p FROM Product p WHERE p.active = true AND p.category = :category")
    List<Product> findActiveByCategoryIgnoreCase(@Param("category") String category);
    
    @Query("SELECT p FROM Product p WHERE p.active = true")
    List<Product> findAllActive();
}

