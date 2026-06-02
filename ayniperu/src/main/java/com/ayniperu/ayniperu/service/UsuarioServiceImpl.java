package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.LoginRequestDTO;
import com.ayniperu.ayniperu.dto.AuthResponseDTO;
import com.ayniperu.ayniperu.dto.UsuarioRegistroDTO;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.repository.UsuarioRepository;
import com.ayniperu.ayniperu.repository.VoluntarioRepository;
import com.ayniperu.ayniperu.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final VoluntarioRepository voluntarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Override
    @Transactional
    public Usuario registrarVoluntario(UsuarioRegistroDTO registroDTO) {
        if (usuarioRepository.existsByUsername(registroDTO.getUsername())) {
            throw new RuntimeException("El username ya existe");
        }
        if (usuarioRepository.existsByEmail(registroDTO.getEmail())) {
            throw new RuntimeException("El email ya está registrado");
        }

        Usuario usuario = Usuario.builder()
                .username(registroDTO.getUsername())
                .password(passwordEncoder.encode(registroDTO.getPassword()))
                .nombre(registroDTO.getNombre())
                .apellido(registroDTO.getApellido())
                .email(registroDTO.getEmail())
                .telefono(registroDTO.getTelefono())
                .direccion(registroDTO.getDireccion())
                .rol("VOLUNTARIO")
                .activo(true)
                .build();

        usuario = usuarioRepository.save(usuario);

        Voluntario voluntario = Voluntario.builder()
                .dni(registroDTO.getDni())
                .usuario(usuario)
                .disponible(true)
                .build();

        voluntarioRepository.save(voluntario);
        return usuario;
    }

    @Override
    public AuthResponseDTO login(LoginRequestDTO loginDTO) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginDTO.getUsername(),
                        loginDTO.getPassword()
                )
        );

        String token = jwtUtil.generateToken(auth.getName());
        Usuario usuario = usuarioRepository.findByUsername(loginDTO.getUsername())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return AuthResponseDTO.builder()
                .token(token)
                .username(usuario.getUsername())
                .rol(usuario.getRol())
                .build();
    }

    @Override
    public Usuario findByUsername(String username) {
        return usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    @Override
    @Transactional
    public Usuario guardarUsuario(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    @Override
    @Transactional
    public void cambiarPassword(Long usuarioId, String passwordActual, String passwordNueva) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (!passwordEncoder.matches(passwordActual, usuario.getPassword())) {
            throw new RuntimeException("La contraseña actual es incorrecta");
        }

        usuario.setPassword(passwordEncoder.encode(passwordNueva));
        usuarioRepository.save(usuario);
    }
}