import { Routes } from '@angular/router';
import { Lms } from './components/lms/lms';
import { Dcf } from './components/dcf/dcf';
import { DynamicCustomerForm } from './components/dynamic-customer-form/dynamic-customer-form';

export const routes: Routes = [
  {
    path: 'lms',
    component: Lms
  },
  {
    path: 'dcf',
    component: Dcf
  },
  {
    path: 'dynamic-custom-form',
    component: DynamicCustomerForm
  }
];
