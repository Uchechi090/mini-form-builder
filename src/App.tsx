import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./app/Layout";
import { routes } from "./routes";
import "./App.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {routes.map((route) => {
          const Component = (route as any).Component;
          const childPath = route.index ? undefined : route.path?.replace(/^\//, "")
          return (
          <Route
            key={route.path ?? String(route.index)}
            index={route.index}
            path={childPath}
            element={
              <Suspense fallback={<div>Loading...</div>}>
                {Component ? <Component /> : null}
              </Suspense>
            }
          />
        )})}
      </Route>
    </Routes>
  );
};

export default App;
