type FoodTypes = 'protein' | 'sideDish' | 'vegetables';

export interface IFood {
    label: string;
    type: FoodTypes;
    proteins: number;
    fats: number;
    carbohydrates: number;
    calories: number;
}
