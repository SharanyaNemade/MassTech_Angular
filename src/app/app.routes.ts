import { Routes } from '@angular/router';
import { First } from './first/first';
import { Second } from './second/second';
import { Pnf } from './pnf/pnf';

export const routes: Routes = [
    {path:'', redirectTo:'/first', pathMatch:'full'},
    {path:'first', component:First},
    {path:'second', component:Second},
    {path:'**', component:Pnf}
];
