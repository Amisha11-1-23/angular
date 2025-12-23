import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog,MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon'
import { MatInputModule } from '@angular/material/input';
import { Employee } from '../../model/class/employee';
import { EmployeeService } from '../../service/employee.service';
@Component({
  selector: 'app-employeedailog',
  imports: [MatDialogModule,MatDialogTitle,MatDialogContent, MatDialogActions,
    MatButtonModule, MatIconModule,MatFormFieldModule,MatInputModule],
  changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl: './employeedailog.component.html',
  styleUrl: './employeedailog.component.css'
})
export class EmployeedailogComponent {

  readonly dialogRef=inject(MatDialogRef<EmployeedailogComponent>);
  data=inject<Employee>(MAT_DIALOG_DATA);

  constructor(private employeeservice:EmployeeService){}

  // addOrEditEmployee(employee2:Employee){
  //   if(employee2.empId!==0){
  //     this.employeeservice.
  
  }

