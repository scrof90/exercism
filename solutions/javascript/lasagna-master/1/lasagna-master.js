/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */

// 1

export function cookingStatus(timer) {
  if (timer === undefined) return 'You forgot to set the timer.';
  if (timer === 0) return 'Lasagna is done.';
  return 'Not done, please wait.';
}

// 2

export function preparationTime(layers, prepTime = 2) {
  return layers.length * prepTime;
}

// 3

export function quantities(layers) {
  return layers.reduce(
    (obj, key) => {
      if (key === 'noodles') {
        obj[key] += 50;
      }
      if (key === 'sauce') {
        obj[key] += 0.2;
      }
      return obj;
    },
    {
      noodles: 0,
      sauce: 0,
    }
  );
}

// 4

export function addSecretIngredient(friendsList, myList) {
  const secretIngredient = friendsList[friendsList.length - 1];
  myList.push(secretIngredient);
}

// 5

export function scaleRecipe(recipe, portions = 1) {
  const scaledRecipe = recipe;
  for (let key in scaledRecipe) {
    scaledRecipe[key] *= portions / 2;
  }
  return scaledRecipe;
}
