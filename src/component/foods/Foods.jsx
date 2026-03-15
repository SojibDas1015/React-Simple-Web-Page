import './FoodContainer.css';
import React, { use, useState } from 'react';
import FoodDisplay from '../FoodDisplay';

const Foods = ({ loadFood }) => {
    const foodData = use(loadFood);
    const [foodItem, setFoodItem] = useState([]);
    const [foodPicture, setFoodPicture] = useState([]);
    const eatFood = (food) => {
        const newFood = [...foodItem, food];
        setFoodItem(newFood)
    }
    const eatFoodPicture = (food) => {
        const newFoodPic = [...foodPicture, food];
        setFoodPicture(newFoodPic)
    }
    return (
        <div>
            <h1>All Foods: {foodData.meals.length}</h1>
            <h4>Eating Food : {foodItem.length}</h4>
            {
                foodPicture.map((picture, index) => <img key={index} className='picture-width' src={picture}></img>)
            }
            <div className='all-food-container'>
                {
                    foodData.meals.map(food => <FoodDisplay
                        key={food.idMeal}
                        eatFood={eatFood}
                        food={food}
                        eatFoodPicture={eatFoodPicture}
                    ></FoodDisplay>)
                }
            </div>
        </div>
    );
};

export default Foods;