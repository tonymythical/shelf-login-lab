import { Routes, Route } from "react-router";

import { BooksProvider } from "./context/BooksContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import Shelf from "./components/Shelf.jsx";
import BookDetail from "./components/BookDetail.jsx";
import AddBook from "./components/AddBook.jsx";
import StatusList from "./components/StatusList.jsx";
import About from "./components/About.jsx";
import NotFound from "./components/NotFound.jsx";
import LoginPage from "./components/LoginPage.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import RedirectIfSignedIn from "./components/RedirectIfSignedIn.jsx";
import OldShelf from "./components/OldShelf.jsx";

function App() {
  return (
    <BooksProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="books" element={<Shelf />} />
          <Route
            path="books/reading"
            element={<StatusList status="reading" title="Currently reading" />}
          />
          <Route
            path="books/want"
            element={<StatusList status="want" title="Want to read" />}
          />
          <Route
            path="books/done"
            element={<StatusList status="finished" title="Finished" />}
          />
          <Route element={<RequireAuth />}>
            <Route path="books/new" element={<AddBook />} />
          </Route>
          <Route path="books/:id" element={<BookDetail />} />
          <Route element={<RedirectIfSignedIn />}>
            <Route path="login" element={<LoginPage />} />
          </Route>
          <Route path="about" element={<About />} />
          <Route path="shelf" element={<OldShelf />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BooksProvider>
  );
}

export default App;