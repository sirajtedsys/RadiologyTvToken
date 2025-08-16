import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DoctorsTokenPageRoutingModule } from './doctors-token-routing.module';

import { DoctorsTokenPage } from './doctors-token.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DoctorsTokenPageRoutingModule
  ],
  declarations: [DoctorsTokenPage],
  exports:[DoctorsTokenPage]
})
export class DoctorsTokenPageModule {}
