import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

// Define a type for the slice state
export interface WorksListState {
  value: [];
}

// Define the initial state using that type
// const initialState: CounterState = {
//     value: 0
// }

export const worksListSlice = createSlice({
  name: 'works',
  initialState: {
    currentWorkIndex: -1,
    worksList: [],
    currentWork: null
  },
  reducers: {
    setWorksList: (state, action: PayloadAction<any>) => {
      state.worksList = action.payload;
    },
    setCurrentWorkIndex: (state, action) => {
      state.currentWorkIndex = action.payload;
    },
    setCurrentWork: (state, action) => {
      state.currentWork = action.payload
    },
    updateCurrentWorkSkills: (state, action) => {
      // const newWorksList: any = works.worksList;
      // const workToChange: any = works.worksList[works.currentWorkIndex];
      // workToChange.skills[selectedSkillIndex].skillOwned = value;
      // newWorksList[works.currentWorkIndex] = workToChange;
      // setWorksList(newWorksList);
      console.log('currentwork skills', state.worksList[state.currentWorkIndex])
      console.log('*******', action.payload)
      // state.worksList = 
    }
  },
});

// Action creators are generated for each case reducer function
export const { setWorksList, setCurrentWorkIndex, setCurrentWork, updateCurrentWorkSkills } = worksListSlice.actions;

export default worksListSlice.reducer;
