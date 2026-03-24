import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const notesApi = createApi({
    reducerPath: 'notesApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    tagTypes: ['Note'],
    endpoints: (builder) => ({
        getNotes: builder.query({
            query: () => 'notes',
            providesTags: ['Note']
        }),
        addNote: builder.mutation({
            query: (newNote) => ({
                url: 'notes',
                method: 'POST',
                body: newNote
            }),
             invalidatesTags: ["Note"],  // cache disable
        }),
        updateNote: builder.mutation({
            query: ({ id, ...updateNotes }) => ({
                url: `notes/${id}`,
                method: 'PATCH',
                body: updateNotes
            }),
             invalidatesTags: ["Note"],
        }),
        deleteNote: builder.mutation({
            query: (id)=> ({
                url: `notes/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["Note"],
        })
    })
})

export const {
    useGetNotesQuery,
    useAddNoteMutation,
    useUpdateNoteMutation,
    useDeleteNoteMutation,
} = notesApi
