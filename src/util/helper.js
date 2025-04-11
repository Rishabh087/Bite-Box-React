export function filterCard(allrestaurant , searchText){
  const filterdata =   allrestaurant.filter((restaurant) => restaurant?.info.name?.toLowerCase().includes(searchText));
  return filterdata ;   

}