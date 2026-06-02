package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Inscripcion;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.model.Actividad;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InscripcionRepository extends JpaRepository<Inscripcion, Long> {


    boolean existsByVoluntarioAndActividad(Voluntario voluntario, Actividad actividad);


    Optional<Inscripcion> findByVoluntarioAndActividad(Voluntario voluntario, Actividad actividad);


    List<Inscripcion> findByVoluntario(Voluntario voluntario);


    long countByActividad(Actividad actividad);


    long countByAsistioTrue();
}