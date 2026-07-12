export function lifeBar(actor) {
  let state = '';
  if (actor.health > 50) {
    state = 'healthy';
  } else if (actor.health < 15) {
    state = 'critical'; 
  } else {   
    state = 'wounded';
  }
  return state;
}