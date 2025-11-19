import { Injectable } from '@angular/core';
import { Producto } from '../model/producto';
import { HttpClient } from '@angular/common/http';
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private baseUrl: string = 'http://localhost:8081/api/productos';

  constructor(private http: HttpClient) { }

  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Laptop HP Pavilion',
      precio: 899.99,
      imagenUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    },
    {
      id: 2,
      nombre: 'Mouse Inalámbrico Logitech',
      precio: 29.99,
      imagenUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500'
    },
    {
      id: 3,
      nombre: 'Teclado Mecánico RGB',
      precio: 79.99,
      imagenUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'
    },
    {
      id: 4,
      nombre: 'Monitor Samsung 27"',
      precio: 349.99,
      imagenUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500'
    },
    {
      id: 5,
      nombre: 'Auriculares Sony WH-1000XM4',
      precio: 349.99,
      imagenUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 6,
      nombre: 'Webcam Logitech C920',
      precio: 69.99,
      imagenUrl: 'https://www.bhphotovideo.com/images/images2500x2500/Logitech_960_000764_C920_832460.jpg'
    },
    {
      id: 7,
      nombre: 'Disco Duro Externo 1TB',
      precio: 59.99,
      imagenUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56a16d5?w=500'
    },
    {
      id: 8,
      nombre: 'Tablet iPad Air',
      precio: 599.99,
      imagenUrl: 'https://tse3.mm.bing.net/th/id/OIP.Vipa49pF3Gg7tLlF5QxwQgHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
    }
  ];

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.baseUrl);
  }

  crearProducto(producto: Omit<Producto, 'id'>): Observable<Producto> {
    return this.http.post<Producto>(this.baseUrl, producto);
  }

  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
