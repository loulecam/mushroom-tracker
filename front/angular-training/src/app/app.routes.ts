import { Routes } from '@angular/router';
import { MushroomList } from './pages/mushroom-list/mushroom-list';
import { Home } from './pages/home/home';


export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'mushrooms',
        component: MushroomList,
    }
];
