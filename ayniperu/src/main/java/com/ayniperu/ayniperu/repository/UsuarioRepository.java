package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    /**
     * Busca un usuario por su nombre de usuario (username).
     * Se usa en el servicio de autenticación (login) y para validar unicidad al registrar.
     *
     * @param username El nombre de usuario a buscar.
     * @return Un Optional con el Usuario si existe, o vacío si no.
     */
    Optional<Usuario> findByUsername(String username);

    /**
     * Verifica si ya existe un usuario con el mismo email.
     * Se usa al registrar un nuevo voluntario para garantizar que el email sea único.
     *
     * @param email El email a verificar.
     * @return true si existe un usuario con ese email, false en caso contrario.
     */
    boolean existsByEmail(String email);

    /**
     * Verifica si ya existe un usuario con el mismo username.
     * Se usa al registrar un nuevo usuario (admin o voluntario) para garantizar unicidad.
     *
     * @param username El username a verificar.
     * @return true si existe, false en caso contrario.
     */
    boolean existsByUsername(String username);
}