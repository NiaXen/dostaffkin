import { Component, signal } from '@angular/core';
import { Header } from '../../header/header';
import { DELIVERY_SIZES, DELIVERY_SPEEDS } from './order.config';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-order',
  imports: [Header],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {
  public readonly sizes = DELIVERY_SIZES;
  public readonly speeds = DELIVERY_SPEEDS;

  public map: any;
  private mapRoute: any;

  public routeForm: FormGroup;
  public orderForm: FormGroup;

  public orderId: any = signal(null);
  public calculationResult: any = signal(null);
}



constructor(private FormBuilder: FormBuilder) {
        this.routeForm = this.formBuilder.group({
            from: ['', Validators.required],
            to: ['', Validators.required],
            size: ['xs', Validators.required],
            speed: ['regular', Validators.required]
        });
        this.orderForm = this.formBuilder.group({
            name: ['', Validators.required],
            phone: ['', [Validators.required]],
            comment: ['']
        });
    }