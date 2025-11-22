import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../service/producto.service';
import { Producto } from '../../model/producto';
import { ProductoCardComponent } from '../producto-card/producto-card.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-producto-list',
  imports: [CommonModule, ProductoCardComponent],
  templateUrl: './producto-list.component.html',
  styleUrl: './producto-list.component.css'
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];

  constructor(private productoService: ProductoService, private router: Router) { }

  ngOnInit(): void {
    this.productoService.getProductos()
    .subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (error) => {
        console.error(error)
          alert('Ocurrio un error al consultar la lista de productos');
        }
      });
  }

  private cargarProductos(): void {
    this.productoService.getProductos()
      .subscribe({
        next: (data) => {
          this.productos = data;
        },
        error: (error) => {
          console.error(error);
          alert('Ocurrió un error al consultar la lista de productos');
        }
      });
  }

  onNewProduct(): void {
    this.router.navigateByUrl("/nuevo");
  }

  onProductoEliminado(id: number): void {
    this.productoService.eliminarProducto(id)
      .subscribe({
        next: () => {
          this.cargarProductos();
        },
        error: (error) => {
          console.error(error);
          alert('Error al eliminar el producto');
        }
      });
  }
}
