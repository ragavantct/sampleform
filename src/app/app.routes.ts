import { Routes } from '@angular/router';
import { Form } from './form/form';  
import { Table } from './table/table';  

export const routes: Routes = [
      { path: 'form', component: Form },
      { path: 'table', component: Table}
];
