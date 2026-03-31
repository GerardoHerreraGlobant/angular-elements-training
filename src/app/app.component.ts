import { Component, Injector } from '@angular/core';
import { CalculatorWidgetComponent } from './calculator-widget/calculator-widget.component';
import { createCustomElement } from '@angular/elements';

@Component({
  selector: 'app-root',
  imports: [CalculatorWidgetComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-elements-example';
  widgetResult = 'Widget Result: -';

  printOutput(event: number): void {
    this.widgetResult = `Widget Result: ${event}`;
  }
  constructor(injector: Injector) {
    // Convert `CalculatorWidgetComponent` to a custom element.
    const calculatorElement = createCustomElement(CalculatorWidgetComponent, {
      injector,
    });
    // Register the custom element with the browser.
    customElements.define('calculator-element', calculatorElement);
  }
}
