package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Donacion;
import com.ayniperu.ayniperu.model.Voluntario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DonacionRepository extends JpaRepository<Donacion, Long> {

    List<Donacion> findByVoluntario(Voluntario voluntario);

    long count();

    @Query("SELECT d.voluntario.usuario.nombre FROM Donacion d WHERE d.beneficiario.id = :beneficiarioId")
    List<String> findNombresDonantesByBeneficiarioId(@Param("beneficiarioId") Long beneficiarioId);


}