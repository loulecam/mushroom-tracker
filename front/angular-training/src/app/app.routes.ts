import { Routes } from '@angular/router';
import { MushroomList } from './pages/mushroom-list/mushroom-list';
import { Home } from './pages/home/home';
import { AddMushroom } from './pages/add-mushroom/add-mushroom';


export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'mushrooms',
        component: MushroomList,
    },
    {
        path: 'mushrooms/new',
        component: AddMushroom, 
    }
];
