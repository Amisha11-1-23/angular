import { AfterViewInit, Component, inject, OnInit, ViewChild, viewChild } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Employee } from '../../model/class/employee';
import { EmployeeService } from '../../service/employee.service';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog} from '@angular/material/dialog'
import { EmployeedailogComponent } from '../employeedailog/employeedailog.component';
@Component({
  selector: 'app-home',
  imports: [MatFormFieldModule,MatInputModule,MatButtonModule,MatTableModule,MatSortModule,MatPaginatorModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit {

  
//displayedColumns=['empId','empName','aadhaar','email','phone','address','gender','country','state'];
dataSource= new MatTableDataSource<Employee>();
displayedColumns = ['empId', 'empName', 'aadhaar', 'email','phone','address','gender','country','state'];

public employees: Employee[]=[];
public filterEmployees:Employee[]=[]; 


@ViewChild(MatSort) sort!: MatSort;
@ViewChild(MatPaginator) paginator!:MatPaginator;

empName:String='';
aadhaar:number=0;
email:string='';
phone: number=0;
address:string='';
gender:string='';
country:string='';
state:string=''

employee1:Employee={
  empId: 0,
  empName: '',
  aadhaar: 0,
  email: '',
  phone: 0,
  address: '',
  gender: '',
  country: '',
  state: ''
}

readonly dailog=inject(MatDialog);
emps: Employee | undefined;

constructor(private employeeService:EmployeeService){}

 ngAfterViewInit(): void {
     this.employeeService.getEmployeeList().subscribe((data)=>{
      this.employees=data;
      this.dataSource= new MatTableDataSource<Employee>(data);
      this.dataSource.sort=this.sort;
      this.dataSource.paginator=this.paginator;
     })
 }

 searchEmployee(input:any){
  this.filterEmployees=this.employees.filter(item=>item.empName?.toLowerCase().includes(input.toLowerCase())
|| item.gender?.toString().includes(input)
|| item.country?.toString().includes(input)
|| item.empId?.toString().includes(input)
|| item.phone?.toString().includes(input));
this.dataSource = new MatTableDataSource<Employee>(this.filterEmployees);
}

openCustDialog(emps:Employee):void{
  const dailogRef=this.dailog.open(EmployeedailogComponent,{
    data:emps
  });

  dailogRef.afterClosed().subscribe(result=>{
    if(result!==undefined){
      this.employee1.empId=result.empId;
      this.employee1.empName=result.empName;
      this.employee1.aadhaar=result.aadhaar;
      this.employee1.email=result.email;
      this.employee1.phone=result.phone;
      this.employee1.address=result.address;
      this.employee1.gender=result.gender;
      this.employee1.country=result.country;
      this.employee1.state=result.state;
    }
  })
}


}
