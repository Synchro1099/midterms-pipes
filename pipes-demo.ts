import { AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, map } from 'rxjs';

@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, PercentPipe,TitleCasePipe,JsonPipe, AsyncPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  presentDate = new Date();
  text = 'Jose Rizal';
  price = 200000;
  fruits = ["Apple", "Orange", "Grapes" , "Mango", "Kiwi", "Pomegranate" ];
  decimalNumber1 = 3.14159265359;
  decimalNumber2 = 123456789.987654321;
   a: number = 0.259;
  b: number = 1.3495;
  object: Object = {foo: 'bar', baz: 'qux', nested: {xyz: 3, numbers: [1, 2, 3, 4, 5]}};
  currentTime$ = interval(1000).pipe(map(() => new Date()));
}
