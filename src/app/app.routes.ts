import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SearchComponent } from './components/search/search.component';
import { EmployeedailogComponent } from './components/employeedailog/employeedailog.component';

export const routes: Routes = [
    {path:"home",component:HomeComponent},
    {path:"search",component:SearchComponent},
    {path:"",component:SearchComponent},
    {path:"EmpDailog",component:EmployeedailogComponent}
];
