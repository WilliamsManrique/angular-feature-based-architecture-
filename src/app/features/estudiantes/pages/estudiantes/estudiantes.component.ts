import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './estudiantes.component.html',
  styleUrls: ['./estudiantes.component.css']
})
export class EstudiantesComponent implements OnInit {

  estudianteForm!: FormGroup;

  estudiantes: any[] = [];

  editando: boolean = false;
  indiceEditar: number = -1;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    this.estudianteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],

      apellido: ['', [Validators.required]],

      correo: ['', [
        Validators.required,
        Validators.email
      ]],

      telefono: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{9}$')
      ]],

      edad: ['', [
        Validators.required,
        Validators.min(16),
        Validators.max(60)
      ]],

      carrera: ['', [Validators.required]],

      codigo: ['', [
        Validators.required,
        Validators.minLength(5)
      ]],

      direccion: ['', [
        Validators.required,
        Validators.minLength(5)
      ]]
    });

  }

  guardarEstudiante() {

    if (this.estudianteForm.invalid) {
      this.estudianteForm.markAllAsTouched();
      return;
    }

    if (this.editando) {

      this.estudiantes[this.indiceEditar] =
        this.estudianteForm.value;

      this.editando = false;
      this.indiceEditar = -1;

    } else {

      this.estudiantes.push(this.estudianteForm.value);

    }

    this.estudianteForm.reset();

  }

  editarEstudiante(index: number) {

    this.estudianteForm.patchValue(this.estudiantes[index]);

    this.editando = true;
    this.indiceEditar = index;

  }

  eliminarEstudiante(index: number) {

    this.estudiantes.splice(index, 1);

  }

  campoInvalido(campo: string): boolean {

    const control = this.estudianteForm.get(campo);

    return !!(
      control &&
      control.invalid &&
      (control.touched || control.dirty)
    );

  }

  campoValido(campo: string): boolean {

    const control = this.estudianteForm.get(campo);

    return !!(
      control &&
      control.valid &&
      (control.touched || control.dirty)
    );

  }

}