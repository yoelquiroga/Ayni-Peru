import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.scss']
})
export class ContactoComponent {
  contacto = {
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  };

  enviando = false;

  enviarMensaje(): void {
    this.enviando = true;
    
    // Simulación de envío
    setTimeout(() => {
      alert('¡Mensaje enviado exitosamente!');
      this.resetForm();
      this.enviando = false;
    }, 1000);
  }

  resetForm(): void {
    this.contacto = {
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: ''
    };
  }
}