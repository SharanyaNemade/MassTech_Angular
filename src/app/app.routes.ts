import { Routes } from '@angular/router';
import { First } from './first/first';
import { Second } from './second/second';
import { Pnf } from './pnf/pnf';
<<<<<<< HEAD
import { Third } from './third/third';
import { Pipes } from './pipes/pipes';
import { Form1 } from './form1/form1';
import { Form2 } from './form2/form2';
import { Apitest } from './apitest/apitest';


export const routes: Routes = [
  {path:'',redirectTo:'/fst',pathMatch:'full'},
  {path:'fst',component:First},
  {path:'snd',component:Second},
  {path:'trd',component:Third},
  {path:'pipe',component:Pipes},
  {path:'form1',component:Form1},
  {path:'form2',component:Form2},
  {path:'api',component:Apitest},
  {path:'**',component:Pnf},
=======

export const routes: Routes = [
    {path:'', redirectTo:'/first', pathMatch:'full'},
    {path:'first', component:First},
    {path:'second', component:Second},
    {path:'**', component:Pnf}
>>>>>>> 4f2996e548b3b345959910bd42e4c4202f4b1770
];
