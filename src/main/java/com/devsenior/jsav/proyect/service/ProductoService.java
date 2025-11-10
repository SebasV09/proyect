package com.devsenior.jsav.proyect.service;

import com.devsenior.jsav.proyect.entity.Producto;
import com.devsenior.jsav.proyect.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    /**
     * Encuentra todos los productos
     * @return Lista de todos los productos
     */
    public List<Producto> findAll() {
        return productoRepository.findAll();
    }

    /**
     * Encuentra un producto por su ID
     * @param id ID del producto a buscar
     * @return Optional con el producto si existe, vacío si no existe
     */
    public Optional<Producto> findById(Long id) {
        return productoRepository.findById(id);
    }

    /**
     * Guarda un producto (crea uno nuevo o actualiza uno existente)
     * @param producto Producto a guardar
     * @return Producto guardado
     */
    public Producto save(Producto producto) {
        return productoRepository.save(producto);
    }

    /**
     * Elimina un producto por su ID
     * @param id ID del producto a eliminar
     */
    public void deleteById(Long id) {
        productoRepository.deleteById(id);
    }
}

