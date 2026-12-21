export function sortData({ data = [], form, handleSorted = () => {} }) {
  console.log(form, data);
  switch (form) {
    case "A-Z":
      const azSotedUsers = [...data].sort((a, b) =>
        a.name.localeCompare(b.name),
      );
      handleSorted(azSotedUsers);
      break;
    case "Z-A":
      const zaSotedUsers = [...data].sort((a, b) =>
        b.name.localeCompare(a.name),
      );
      handleSorted(zaSotedUsers);
      break;
    case "Old-New":
      const oldNewSotedUsers = [...data].sort((a, b) => {
        const bDate = new Date(b.createdAt);
        const aDate = new Date(a.createdAt);
        if (aDate > bDate) return 1;
        if (aDate < bDate) return -1;
        return 0;
      });
      handleSorted(oldNewSotedUsers);
      break;
    case "New-Old":
      const newOldSotedUsers = [...data].sort((a, b) => {
        const bDate = new Date(b.createdAt);
        const aDate = new Date(a.createdAt);
        if (aDate > bDate) return -1;
        if (aDate < bDate) return 1;
        return 0;
      });
      handleSorted(newOldSotedUsers);
      break;
    default:
      const unSorted = [...data].reverse();
      handleSorted(unSorted);
      break;
  }
}
