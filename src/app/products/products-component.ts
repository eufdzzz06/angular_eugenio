import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // Opcional con el nuevo control flow, pero útil para pipes
import { ProductModel } from '../models/product.model';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-component.html',
  styles: [`
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, sans-serif;
      background-color: #f9f9f9;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
    h2 {
      color: #333;
      text-align: center;
      margin-bottom: 20px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
      background-color: white;
      border-radius: 8px;
      overflow: hidden;
    }
    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    th {
      background-color: #4CAF50;
      color: white;
      font-weight: bold;
    }
    tr:hover {
      background-color: #f5f5f5;
    }
    .loading {
      text-align: center;
      font-size: 18px;
      color: #666;
      padding: 20px;
    }
    .no-products {
      text-align: center;
      color: #999;
      font-style: italic;
    }
  `]
})
export class ProductsComponent implements OnInit {
  // Inyección de dependencias moderna
  private productService = inject(ProductService);

  // Uso de Signals para el estado
  products = signal<ProductModel[]>([]);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: (err) => console.error(err)
    });
  }
}