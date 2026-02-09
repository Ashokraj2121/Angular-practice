import { Routes } from '@angular/router';
import { Template } from './template/template';
import { DataBinding } from './data-binding/data-binding';
import { ToDoList } from './to-do-list/to-do-list';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { UserInfo } from './user-info/user-info';
import { Infor } from './infor/infor';

export const routes: Routes = [
 { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'template', component: Template },
  { path: 'data-binding', component: DataBinding },
  { path: 'to-do-list', component: ToDoList },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'user-info', component: UserInfo },
  { path: 'infor', component: Infor },
  { path: 'infor/:index', component: Infor }
  
];
