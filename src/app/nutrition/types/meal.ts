import {type IFood} from './food';

export interface IMeal {
    label: string;
    mealtime: string;
    foods: IFood[];
}
