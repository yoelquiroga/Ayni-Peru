package com.ayniperu.ayniperu.service;

import org.springframework.web.multipart.MultipartFile;

public interface CloudinaryService {

    /**
     * Sube una imagen a Cloudinary y devuelve la URL pública.
     * Se usa en los servicios de Actividad, Beneficiario y Aliado al crear/editar.
     */
    String uploadImage(MultipartFile file);
}