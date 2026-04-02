import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Emp {
  constructor(private http:HttpClient){}

<<<<<<< HEAD
  url="http://localhost:5136/api/Employee/FetchE";
  FetchEmpList()
=======
  url=""
  getEmpList()
>>>>>>> 4f2996e548b3b345959910bd42e4c4202f4b1770
  {
    return this.http.get(this.url);
  }

<<<<<<< HEAD
  url2="http://localhost:5136/api/Employee/AddE";
  AddNewEmp(data:any)
  {
    return this.http.post<any>(this.url2,data);
  }

  murl="http://localhost:5136/api/Manager/FetchM";
  FetchManagerList()
  {
    return this.http.get(this.murl);
  }

  durl="http://localhost:5136/api/Employee/DeleteEmp";
  DeleteEmp(id:any){
    return this.http.delete<any>(`${this.durl}/${id}`);
  }
}
=======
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
>>>>>>> 4f2996e548b3b345959910bd42e4c4202f4b1770
