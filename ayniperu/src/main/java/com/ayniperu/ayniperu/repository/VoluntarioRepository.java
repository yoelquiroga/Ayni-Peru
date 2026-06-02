package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Voluntario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VoluntarioRepository extends JpaRepository<Voluntario, Long> {

    Voluntario findByUsuarioId(Long usuarioId);

    @Query("SELECT v FROM Voluntario v JOIN FETCH v.usuario WHERE v.usuario.id = :usuarioId")
    Voluntario findByUsuarioIdWithUser(@Param("usuarioId") Long usuarioId);

    List<Voluntario> findByDisponibleTrue();

    @Query("SELECT v FROM Voluntario v JOIN FETCH v.usuario")
    List<Voluntario> findAllWithUser();
}