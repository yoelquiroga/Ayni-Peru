package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Actividad;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActividadRepository extends JpaRepository<Actividad, Long> {

    /**
     * Lista todas las actividades que están "activas" para los voluntarios.
     * Solo incluye actividades con estado 'PENDIENTE' o 'EN_PROGRESO'.
     * Se usa en la landing page del voluntario para mostrar las actividades disponibles.
     *
     * @return Lista de actividades activas.
     */
    List<Actividad> findByEstadoIn(List<String> estados);

    /**
     * Lista todas las actividades que han sido canceladas.
     * Se usa en el perfil del voluntario para mostrar actividades a las que se inscribió pero fueron canceladas.
     *
     * @return Lista de actividades con estado 'CANCELADA'.
     */
    List<Actividad> findByEstado(String estado);

    /**
     * Cuenta el número total de actividades por estado.
     * Se usa en el dashboard del admin para mostrar métricas.
     *
     * @param estado El estado a contar (PENDIENTE, COMPLETADA, etc.).
     * @return El número de actividades con ese estado.
     */
    long countByEstado(String estado);



    Actividad findWithInscripcionesById(Long id);
}