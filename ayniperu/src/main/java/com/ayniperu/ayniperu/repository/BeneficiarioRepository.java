package com.ayniperu.ayniperu.repository;

import com.ayniperu.ayniperu.model.Beneficiario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BeneficiarioRepository extends JpaRepository<Beneficiario, Long> {

    /**
     * Lista todos los beneficiarios que aún no han sido atendidos.
     * Se usa en la landing page del voluntario para mostrar a quién puede ayudar.
     *
     * @return Lista de beneficiarios con estado "atendido = false".
     */
    List<Beneficiario> findByAtendidoFalse();

    /**
     * Lista todos los beneficiarios que ya han sido atendidos.
     * Se usa en el dashboard del admin para mostrar el historial.
     *
     * @return Lista de beneficiarios con estado "atendido = true".
     */
    List<Beneficiario> findByAtendidoTrue();

    /**
     * Cuenta el número total de beneficiarios atendidos.
     * Se usa en el dashboard del admin para mostrar métricas.
     *
     * @return Cantidad de beneficiarios atendidos.
     */
    long countByAtendidoTrue();

}