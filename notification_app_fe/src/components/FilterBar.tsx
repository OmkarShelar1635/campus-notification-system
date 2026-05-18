import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

interface Props {
  filter: string;

  setFilter: (value: string) => void;
}

const FilterBar = ({
  filter,
  setFilter,
}: Props) => {
  return (
    <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel>
        Notification Type
      </InputLabel>

      <Select
        value={filter}
        label="Notification Type"
        onChange={(e) =>
          setFilter(e.target.value)
        }
      >
        <MenuItem value="All">
          All
        </MenuItem>

        <MenuItem value="Placement">
          Placement
        </MenuItem>

        <MenuItem value="Result">
          Result
        </MenuItem>

        <MenuItem value="Event">
          Event
        </MenuItem>
      </Select>
    </FormControl>
  );
};

export default FilterBar;