import React from "react";
import { Route, Redirect } from "react-router-dom";
import { useAuth } from "../services/authContext";

export default function PrivateRoute({ component: Component, data, ...rest }) {
  const { currentUser } = useAuth();

  return (
    <Route
      {...rest}
      render={(props) => {
        return currentUser ? (
          <Component {...data} {...props} />
        ) : (
          <Redirect to="/login" />
        );
      }}
    ></Route>
  );
}
