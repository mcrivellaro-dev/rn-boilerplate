import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './features/counter/counterSlice'
import worksReducer from './features/works-list/worksListSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    works: worksReducer
  }
})

// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store