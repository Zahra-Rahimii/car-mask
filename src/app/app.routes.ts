import { Routes } from '@angular/router';


export const routes: Routes = [
 {
    path: '',
    redirectTo: '/test',
    pathMatch: 'full'
      },
{
    path:'test',
    loadComponent: () =>
      import('../components/testprimeng/testprimeng.component')
       .then(c => c.TestprimengComponent)
  }
];
