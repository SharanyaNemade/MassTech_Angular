import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Emp {
  constructor(private http:HttpClient){}

  url=""
  getEmpList()
  {
    return this.http.get(this.url);
  }

  url2="";
  addEmp(data:any)
  {
    return this.http.post(this.url2,data);
  }

}

// int x=10;
// varname:datatype=""

// x:number=0;
// name:string='';
// name:any;


// number: digit+decimal
// string: varchar
// any:any type of data
