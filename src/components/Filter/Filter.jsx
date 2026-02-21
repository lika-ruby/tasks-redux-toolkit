import { useDispatch, useSelector } from "react-redux";
import { setStatusFilter, statusFilters } from "../../redux/actions.js";
import { FilterWrapper, Button } from "./Filter.js";

export const Filter = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state) => state.filters.status);

  const handleFilterChange = (filter) => {
    dispatch(setStatusFilter(filter));
  };

  return (
    <FilterWrapper>
      {Object.values(statusFilters).map((filter) => (
        <Button
          key={filter}
          onClick={() => handleFilterChange(filter)}
          disabled={currentFilter === filter}
        >
          {filter}
        </Button>
      ))}
    </FilterWrapper>
  );
};
