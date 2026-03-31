import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-calculator-widget',
  imports: [FormsModule],
  templateUrl: './calculator-widget.component.html',
  styleUrl: './calculator-widget.component.scss'
})
export class CalculatorWidgetComponent {
  widgetInput = input('Angular calculator widget');
  widgetOutput = output<number>();

  number1=0;
  number2=0;

  add(){
    this.widgetOutput.emit(this.number1 + this.number2);
  }

  substract(){
    this.widgetOutput.emit(this.number1 - this.number2);
  }
  multiply(){
    this.widgetOutput.emit(this.number1 * this.number2);
  }
  divide(){
    if(this.number2 !== 0){
      this.widgetOutput.emit(this.number1 / this.number2);
    } else {
      alert('Cannot divide by zero');
    }
  }
}
