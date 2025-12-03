import { Component } from '@angular/core';
import { MenuComponent } from "../../employees/components/menu/menu.component";
import { FooterComponent } from '../components/footer/footer.component';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, MenuComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {

}
