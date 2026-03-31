import { bootstrapApplication, createApplication } from '@angular/platform-browser';

import { createCustomElement } from '@angular/elements';
import { CalculatorWidgetComponent } from './app/calculator-widget/calculator-widget.component';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
  /* (async () => {
    // Create an application reference to get the necessary injector
    const app = await createApplication();

    // Convert the component to a custom element class
    const MyCustomElement = createCustomElement(CalculatorWidgetComponent, { injector: app.injector });

    // Define the custom element in the browser's registry
    if (!customElements.get('calculator-element')) {
      customElements.define('calculator-element', MyCustomElement);
    }
  })(); */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
/*

createApplication({
  providers: [
    // Add global providers here, such as provideRouter([])
  ]
}).then((appRef) => {
  const myElement = createCustomElement(CalculatorWidgetComponent, {
    injector: appRef.injector
  });

  // Register the custom element with the browser
  customElements.define('calculator-element', myElement);
});
 */
