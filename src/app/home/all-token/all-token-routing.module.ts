import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AllTokenPage } from './all-token.page';

const routes: Routes = [
  {
    path: '',
    component: AllTokenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AllTokenPageRoutingModule {}
