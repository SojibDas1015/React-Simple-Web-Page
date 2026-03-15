import './Food.css'
import React, { useState } from 'react';
const FoodDisplay = ({ food, eatFood, eatFoodPicture }) => {

    const [eat, setEat] = useState(false);
    const eating = () =>
    {
        setEat(!eat);
        eatFood(food)
    }
    return (
        <div className={`food-container ${eat?"food-bg":"food-fg"}`}>
            <h3 className={eat?"text-color":'no-text'}>Food Name: {food.strMeal}</h3>
            <img className='image-width' src={food.strMealThumb} alt="" />
            <br />
            <button onClick={eating}>{eat?'Eat':'Not Eat'}</button>
            <button onClick={()=>eatFoodPicture(food.strMealThumb)}>Ear Food</button>
        </div>
    );
};

export default FoodDisplay;