import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule  } from "primeng/button";
import { Dialog } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';   
import { RadioButtonModule } from 'primeng/radiobutton';
import { Order } from '../models/order.model';
import { Product } from '../models/product.model';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { OrderService } from '../services/order-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, Dialog, FormsModule, RadioButtonModule, ProgressSpinnerModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {

  constructor(private orderService: OrderService,
              private router: Router
  ){}

  products: Product[]=[];
  selectedProducts: Product[]=[];
  visible: boolean = false;
  mask: boolean = false;
  metodoPago: string = "Cash";
  
  ngOnInit(){
    this.products = [
      {
        Id: 1,
        Name: 'Dell Inspiron',
        Detail: '32 GB',
        Status: 'available',
        UnitPrice: 2350
      },
      {
        Id: 2,
        Name: 'Lenovo',
        Detail: '27 in',
        Status: 'available',
        UnitPrice: 2509
      },
      {
        Id: 3,
        Name: 'HP mouse',
        Detail: 'optico / Bluetooth',
        Status: 'available',
        UnitPrice: 500
      },
      {
        Id: 4,
        Name: 'Samsung Monitor',
        Detail: '32 in',
        Status: 'available',
        UnitPrice: 3250
      },
      {
        Id: 5,
        Name: 'Toshiba',
        Detail: '16 GB RAM',
        Status: 'not available',
        UnitPrice: 3350
      }
    ]
  }

  showDialog(){
    this.visible = true;
  }

  confirmOrder(){
    this.mask = true;

    let order: Order ={
      Method: this.metodoPago,
      Products: this.selectedProducts,
      Amount: this.getTotal()      
    }

    this.orderService.postOrder(order).subscribe(res =>{
      this.mask = false;
      this.router.navigate(['/orders']);
    });
    
  }
  getTotal(): number {
    return this.selectedProducts
    .reduce((sum, p) => sum + p.UnitPrice, 0);

    
  }

}
