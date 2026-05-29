import { Component, signal } from '@angular/core';

import { Product } from './models/product.model';                                       

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ImgComponent } from './components/img/img.component';
import { ProductComponent } from './components/product/product.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ImgComponent, ProductComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  imgParent = '';
  showImg = signal(true);

  onLoaded(img: string) {
    console.log('log padre', img);
  }

  toggleImg(){    
    this.showImg.update(value => !value)
  }
}
