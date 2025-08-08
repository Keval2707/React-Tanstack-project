import "./App.css";
import { ViewDetails } from "./ViewDetails";
import { EditStudent } from "./EditStudent";
import { StudentTable } from "./StudentTable";
import { CreateStudent } from "./CreateStudent";
import { RouterProvider } from "react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SearchStudent } from "./SearchStudent";

const router = createBrowserRouter([
  {
    path: "/",
    element: <StudentTable />,
  },
  {
    path: "/student/create",
    element: <CreateStudent />,
  },
  {
    path: "/student/edit/:studentid",
    element: <EditStudent />,
  },
  {
    path: "/student/view/:studentid",
    element: <ViewDetails />,
  },
  {
    path: "/student/search",
    element: <SearchStudent />,
  },
]);

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={true} />
    </QueryClientProvider>
  );
}

export default App;

// <BrowserRouter>
//   <Routes>
//     <Route path="/" element={<StudentTable />}></Route>
//     <Route path="/student/create" element={<CreateStudent />}></Route>
//     <Route
//       path="/student/edit/:studentid"
//       element={<EditStudent />}
//     ></Route>
//     <Route
//       path="/student/view/:studentid"
//       element={<ViewDetails />}
//     ></Route>
//   </Routes>
// </BrowserRouter>
