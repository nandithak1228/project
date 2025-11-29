import React from 'react';
import { Box, Stack} from '@mui/material'
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Right from './components/Right';
import Navbar from './components/Navbar';

function App() {
  return (
    <Box>
      <Navbar/>
      <Stack direction="row" spacing={2} justifyContent="space-between">
      <Sidebar/>
      <Feed/>
      <Right/>
    </Stack>
    </Box>
  )
};

export default App;
