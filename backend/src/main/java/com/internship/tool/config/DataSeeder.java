package com.internship.tool.config;

import com.internship.tool.entity.ERole;
import com.internship.tool.entity.Role;
import com.internship.tool.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final com.internship.tool.repository.UserRepository userRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(null, ERole.ROLE_USER));
            roleRepository.save(new Role(null, ERole.ROLE_MODERATOR));
            roleRepository.save(new Role(null, ERole.ROLE_ADMIN));
        }

        if (userRepository.count() == 0) {
            com.internship.tool.entity.User admin = new com.internship.tool.entity.User();
            admin.setUsername("admin");
            admin.setEmail("admin@example.com");
            admin.setPassword(encoder.encode("password123"));
            
            java.util.Set<Role> roles = new java.util.HashSet<>();
            roleRepository.findByName(ERole.ROLE_ADMIN).ifPresent(roles::add);
            admin.setRoles(roles);
            
            userRepository.save(admin);
        }
    }
}
