package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Aliado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AliadoRepository extends JpaRepository<Aliado, Long> {

    /**
     * Lista todos los aliados que están activos (visibles en la landing).
     * Se usa en la landing page del voluntario para mostrar las empresas colaboradoras.
     *
     * @return Lista de aliados con "activo = true".
     */
    List<Aliado> findByActivoTrue();
}