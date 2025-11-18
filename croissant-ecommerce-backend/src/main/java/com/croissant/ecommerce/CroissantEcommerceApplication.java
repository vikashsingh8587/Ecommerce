package com.croissant.ecommerce;

import com.croissant.ecommerce.entity.Product;
import com.croissant.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CroissantEcommerceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CroissantEcommerceApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(ProductRepository productRepository) {
        return args -> {

            if (productRepository.count() > 0) return; // prevent duplicates

            productRepository.save(new Product(null, "Premium Wireless Headphones",
                    "High-quality noise-canceling wireless headphones with 30-hour battery life",
                    12999.0, 50, "Electronics",
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
                    4.7, 2341, true));

            productRepository.save(new Product(null, "4K Wireless Camera",
                    "Ultra HD 4K camera with advanced autofocus and image stabilization",
                    45999.0, 25, "Electronics",
                    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop",
                    4.6, 1834, true));

            productRepository.save(new Product(null, "Smart Watch Pro",
                    "Fitness tracking smartwatch with heart rate monitor and GPS",
                    18999.0, 60, "Electronics",
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
                    4.8, 3456, true));

            productRepository.save(new Product(null, "USB-C Fast Charger",
                    "65W rapid charging adapter compatible with all devices",
                    2499.0, 200, "Electronics",
                    "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
                    4.5, 1256, true));

            // Fashion
            productRepository.save(new Product(null, "Premium Cotton T-Shirt",
                    "100% organic cotton comfortable t-shirt available in multiple colors",
                    799.0, 150, "Fashion",
                    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
                    4.4, 892, true));

            productRepository.save(new Product(null, "Denim Jeans Classic",
                    "Classic blue denim jeans with comfortable fit and stylish design",
                    1999.0, 80, "Fashion",
                    "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
                    4.6, 1567, true));

            productRepository.save(new Product(null, "Running Sports Shoes",
                    "Lightweight running shoes with cushioned sole and breathable mesh",
                    4999.0, 100, "Fashion",
                    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
                    4.7, 2145, true));

            productRepository.save(new Product(null, "Elegant Leather Jacket",
                    "Genuine leather jacket perfect for casual and formal occasions",
                    12999.0, 35, "Fashion",
                    "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
                    4.8, 1423, true));

            // Home & Kitchen
            productRepository.save(new Product(null, "Stainless Steel Cookware Set",
                    "Complete cookware set with non-stick coating and heat-resistant handles",
                    8999.0, 45, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1595521624752-2d93c5da1b50?w=500&h=500&fit=crop",
                    4.7, 876, true));

            productRepository.save(new Product(null, "Coffee Maker Pro",
                    "Programmable coffee maker with built-in grinder and thermal carafe",
                    5499.0, 60, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1629326021765-314a00c93ca9?w=500&h=500&fit=crop",
                    4.5, 654, true));

            productRepository.save(new Product(null, "LED Kitchen Lighting",
                    "Modern LED under-cabinet lighting system with dimmer control",
                    3999.0, 90, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1565636192335-14e9e1dd034d?w=500&h=500&fit=crop",
                    4.6, 512, true));

            productRepository.save(new Product(null, "Ergonomic Kitchen Knives",
                    "Professional chef knife set with ergonomic handles and sharp blades",
                    2999.0, 120, "Home & Kitchen",
                    "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&h=500&fit=crop",
                    4.8, 1289, true));

            // Books
            productRepository.save(new Product(null, "The Art of Programming",
                    "A comprehensive guide to mastering programming concepts and best practices",
                    599.0, 200, "Books",
                    "https://images.unsplash.com/photo-1544716278-ca5e3af4abd8?w=500&h=500&fit=crop",
                    4.7, 3421, true));

            productRepository.save(new Product(null, "Business Strategy Masterclass",
                    "Learn proven strategies for building successful businesses",
                    699.0, 150, "Books",
                    "https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=500&fit=crop",
                    4.6, 2156, true));

            productRepository.save(new Product(null, "Digital Marketing Handbook",
                    "Complete guide to modern digital marketing techniques and tools",
                    549.0, 180, "Books",
                    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=500&fit=crop",
                    4.5, 1834, true));

            productRepository.save(new Product(null, "Personal Finance Guide",
                    "Master financial planning, investing, and wealth management",
                    449.0, 250, "Books",
                    "https://images.unsplash.com/photo-1543002588-d83cea6bafff?w=500&h=500&fit=crop",
                    4.8, 2567, true));

            // Sports
            productRepository.save(new Product(null, "Yoga Mat Premium",
                    "Non-slip yoga mat with cushioning for comfort and stability",
                    1299.0, 100, "Sports",
                    "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
                    4.7, 1456, true));

            productRepository.save(new Product(null, "Dumbbell Set 10kg",
                    "Adjustable dumbbells perfect for home fitness and strength training",
                    3999.0, 70, "Sports",
                    "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
                    4.8, 2134, true));

            productRepository.save(new Product(null, "Fitness Tracker Band",
                    "Wearable fitness tracker with step counter and calorie burn monitoring",
                    1999.0, 120, "Sports",
                    "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop",
                    4.6, 1678, true));

            productRepository.save(new Product(null, "Professional Bicycle",
                    "High-performance bicycle with 21-speed gears and alloy frame",
                    12499.0, 40, "Sports",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
                    4.7, 987, true));
        };
    }
}
