import { Component } from '@angular/core';
import { Emp } from '../emp';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-api',
  imports: [CommonModule],
  templateUrl: './api.html',
  styleUrl: './api.scss',
})
export class Api {
  constructor(private service:Emp){
    this.getEmp();
  }

  empdata:any;
  getEmp()
  {
    this.service.getEmpList().subscribe({
      next:res=>{
        this.empdata=res;
      },
      error:err=>{
        console.log(err);
      }
    });
  }

  saveEmp(data:any)
  {
    this.service.addEmp(data).subscribe({
      next:res=>{
        alert('added success')
      },
      error:err=>{
        console.log(err);
      }
    });
  }
}
