export function paginate(currentPage, numOfItems, paginationItems = []) {
  const num = numOfItems; //Array is zero based.
  const page = currentPage - 1;
  let start = page * num;
  let end = start + num;
  return paginationItems.slice(start, end);
}
