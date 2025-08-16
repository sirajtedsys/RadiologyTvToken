import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AllTokenPageRoutingModule } from './all-token-routing.module';

import { AllTokenPage } from './all-token.page';
import { DoctorsTokenPageModule } from '../doctors-token/doctors-token.module';
import { TokenDetailsPageModule } from '../token-details/token-details.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AllTokenPageRoutingModule,
    DoctorsTokenPageModule,
    TokenDetailsPageModule,
  ],
  declarations: [AllTokenPage]
})
export class AllTokenPageModule {}
