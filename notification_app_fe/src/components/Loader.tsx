import {
  CircularProgress,
  Box,
} from "@mui/material";

const Loader = () => {
  return (
    <Box sx={{ textAlign: "center", mt: 5 }}>
      <CircularProgress />
    </Box>
  );
};


export default Loader;