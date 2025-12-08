import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';



@NgModule({
  declarations: [
    MainLayoutComponent,
    AdminLayoutComponent
  ],
  imports: [
    CommonModule
  ]
})
export class LayoutModule { }
