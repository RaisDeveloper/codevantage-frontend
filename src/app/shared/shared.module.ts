import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { CardComponent } from './components/card/card.component';
import { ModalComponent } from './components/modal/modal.component';
import { HasRoleDirective } from './directives/has-role.directive';
import { DateFormatPipe } from './pipes/date-format.pipe';



@NgModule({
  declarations: [
    NavbarComponent,
    SidebarComponent,
    CardComponent,
    ModalComponent,
    HasRoleDirective,
    DateFormatPipe
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
