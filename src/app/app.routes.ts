import { ListCardsComponent } from './employees/components/list-cards/list-cards.component';
import { Routes } from '@angular/router';
import { ListEmployeesComponent } from './employees/components/list-employees/list-employees.component';;

export const routes: Routes = [
    {
        title:'Lista de Empleados',
        path:'employees',
        component:ListEmployeesComponent
    },

    {
        title:'Lista de Tarjetas',
        path:'cards',
        component:ListCardsComponent
    },

    {
        path: '**',
        redirectTo: 'employees',
        pathMatch:'full'
    }
    

];
