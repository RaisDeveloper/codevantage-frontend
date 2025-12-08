import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ManageStudentsComponent } from './manage-students/manage-students.component';
import { ManageCoursesComponent } from './manage-courses/manage-courses.component';
import { ManageInstructorsComponent } from './manage-instructors/manage-instructors.component';
import { ManageNoticesComponent } from './manage-notices/manage-notices.component';


@NgModule({
  declarations: [
    AdminComponent,
    DashboardComponent,
    ManageStudentsComponent,
    ManageCoursesComponent,
    ManageInstructorsComponent,
    ManageNoticesComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
