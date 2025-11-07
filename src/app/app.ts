import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { ButtonModule  } from "primeng/button";
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-root',
  standalone: true,   
  imports: [RouterOutlet, MenuModule, ButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('web-app-pagos');
  items: MenuItem[]=[];

  ngOnInit() {
    this.items = [
        {label: 'Products', routerLink: '/products' },
        {label: 'Orders', routerLink: '/orders' }
    ]
  }
}
