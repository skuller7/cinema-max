package rc.ac.singidunum.programski_jezici.config;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

/**
 * Public:  browsing halls/projections, creating a customer, registering a user.
 * Admin:   everything else (listing/reading customers, users, tickets, and all edits/deletes).
 * Admin credentials come from APP_ADMIN_USERNAME / APP_ADMIN_PASSWORD (backend.env).
 */
@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // stateless API, no cookies
            .cors(Customizer.withDefaults()) // honour @CrossOrigin on controllers
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/hall", "/api/hall/*",
                        "/api/projection", "/api/projection/*").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/customer", "/api/user").permitAll()
                .anyRequest().hasRole("ADMIN"))
            .httpBasic(basic -> basic
                // plain 401 without WWW-Authenticate, so browsers don't pop up a login dialog
                .authenticationEntryPoint((req, res, ex) -> res.sendError(HttpServletResponse.SC_UNAUTHORIZED)));
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService adminUser(@Value("${app.admin.username}") String username,
                                        @Value("${app.admin.password}") String password,
                                        PasswordEncoder encoder) {
        return new InMemoryUserDetailsManager(
                User.withUsername(username).password(encoder.encode(password)).roles("ADMIN").build());
    }
}
