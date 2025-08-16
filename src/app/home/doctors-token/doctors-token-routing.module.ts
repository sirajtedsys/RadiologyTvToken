import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DoctorsTokenPage } from './doctors-token.page';

const routes: Routes = [
  {
    path: '',
    component: DoctorsTokenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DoctorsTokenPageRoutingModule {}
