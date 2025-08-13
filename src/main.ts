import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import mat from '@primeuix/themes/lara';
import { providePrimeNG } from 'primeng/config';

import { TestprimengComponent } from './components/testprimeng/testprimeng.component';

bootstrapApplication(TestprimengComponent, {
  providers: [
    provideAnimations(),
    providePrimeNG({
      theme: {
          preset: mat
      }
  })] // برای انیمیشن‌های PrimeNG
}).catch(err => console.error(err));
