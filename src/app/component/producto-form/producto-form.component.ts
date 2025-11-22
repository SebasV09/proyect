import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductoService } from '../../service/producto.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  productoForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required]],
      precio: ['', [Validators.required, Validators.min(0.01)]],
      imagenUrl: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.productoForm.valid) {
      const productoData = {
        nombre: this.productoForm.value.nombre,
        precio: parseFloat(this.productoForm.value.precio),
        imagenUrl: this.productoForm.value.imagenUrl
      };
      
      this.productoService.crearProducto(productoData)
        .subscribe({
          next: (data) => {
            alert('Producto creado exitosamente');
            this.productoForm.reset();
            this.router.navigateByUrl("/productos")
          },
          error: (error) => {
            console.error(error)
            alert("Error al crear el producto");
          }
        });
    } else {
      this.productoForm.markAllAsTouched();
    }
  }

  get nombre() {
    return this.productoForm.get('nombre');
  }

  get precio() {
    return this.productoForm.get('precio');
  }

  get imagenUrl() {
    return this.productoForm.get('imagenUrl');
  }
}

