
export function filterCard(allrestaurant, searchText) {

  const searchLower = searchText ? searchText.toLowerCase() : "";

  const filterdata = allrestaurant.filter((restaurant) => {

    return restaurant?.name?.toLowerCase().includes(searchLower);
  });

  return filterdata;
}