import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TableModule } from 'primeng/table';
import { OrderService } from '../services/order-service';
import { Order } from '../models/order.model';
import { signal } from '@angular/core';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, TableModule, ButtonModule, FormsModule, RadioButtonModule, ProgressSpinnerModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent {

  constructor(private orderService: OrderService){}

  orders = signal<Order[]>([]);
   
  mask: boolean = false;

  ngOnInit(){
    this.getOrders();
  }
  
  getOrders() {
    
    this.orderService.getOrders().subscribe(res =>{      
      this.orders.set(res)
      console.log(res);
    });
  }

  cancelOrder($event: PointerEvent, order: Order) {

    this.orderService.CancelOrder(String(order.OrderId), String(order.Provider)).subscribe({
      next: (res) => {    
        this.getOrders();
      },
      error: err => console.error(err)
    });

  }
  payOrder($event: PointerEvent, order: Order) {
    this.orderService.PayOrder(String(order.OrderId), String(order.Provider)).subscribe({
      next: (res) => {    
        this.getOrders();
      },
      error: err => console.error(err)
    });
  }

}
