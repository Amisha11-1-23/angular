import { Component, OnInit } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { Employee } from '../../model/class/employee';
import { CommonModule, NgClass } from '@angular/common';
import { EmployeeService } from '../../service/employee.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-search',
  imports: [MatButtonModule,CommonModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent{

  emp: Employee[]=[];
   
  constructor(private http:HttpClient) { }

  ngOnInit(): void {
  
    // this.emp=[{
    //   "empId": 1,
    //   "empName": "Amisha",
    //   "aadhaar": 123456789,
    //   "email": "abc@gmail.com",
    //   "phone": 1234567890,
    //   "address": "mumbai",
    //   "gender": "female",
    //   "country": "india",
    //   "state": "maharastra"
    // }]

  }

  // private getEmployees(){
  //   this.employeeService.getEmployeeList().subscribe(data=>{
  //     this.emp=data;
  //   })
  // }

  getAllUser(){
    this.http.get("http://localhost:8080/api/v1/emp").subscribe((result:any)=>{
      this.emp=result;
    })
  }

}
