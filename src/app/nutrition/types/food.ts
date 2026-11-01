type FoodTypes = 'vegetables' | 'sideDish' | 'protein';

export interface IFood {
  label: string;
  type: FoodTypes;
  proteins: number;
  fats: number;
  carbohydrates: number;
  calories: number;
}
