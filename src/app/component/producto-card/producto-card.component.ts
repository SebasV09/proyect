import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Producto } from '../../model/producto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-producto-card',
  imports: [CommonModule],
  templateUrl: './producto-card.component.html',
  styleUrl: './producto-card.component.css'
})
export class ProductoCardComponent {
  @Input() producto!: Producto;
  @Output() eliminar = new EventEmitter<number>();

  eliminarProducto(): void {
    if (confirm(`¿Está seguro de que desea eliminar el producto "${this.producto.nombre}"?`)) {
      this.eliminar.emit(this.producto.id);
    }
  }
}