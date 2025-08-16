import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    children:[
      {
        path: 'all-token',
        loadChildren: () => import('./all-token/all-token.module').then( m => m.AllTokenPageModule)
      },
      {
        path: 'a',
        loadChildren: () => import('./doctors-token/doctors-token.module').then( m => m.DoctorsTokenPageModule)
      },
      {
        path: 'token-details',
        loadChildren: () => import('./token-details/token-details.module').then( m => m.TokenDetailsPageModule)
      },
    ]
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}
